import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "content.db");

let db;

export function getDb() {
  if (db) return db;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );
    CREATE TABLE IF NOT EXISTS pages (
      slug TEXT PRIMARY KEY,
      title TEXT,
      meta TEXT,
      h1 TEXT,
      intro TEXT,
      body TEXT,
      faqs TEXT DEFAULT '[]'
    );
    CREATE TABLE IF NOT EXISTS services (
      slug TEXT PRIMARY KEY,
      name TEXT,
      sort INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1,
      data TEXT DEFAULT '{}'
    );
    CREATE TABLE IF NOT EXISTS locations (
      slug TEXT PRIMARY KEY,
      name TEXT,
      sort INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1,
      data TEXT DEFAULT '{}'
    );
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT,
      service TEXT,
      name TEXT,
      phone TEXT,
      email TEXT,
      message TEXT,
      address TEXT,
      details TEXT DEFAULT '{}',
      photos TEXT DEFAULT '[]',
      status TEXT DEFAULT 'New',
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      passhash TEXT,
      salt TEXT
    );
  `);
  return db;
}

export function getSetting(key, fallback = "") {
  const row = getDb()
    .prepare("SELECT value FROM settings WHERE key = ?")
    .get(key);
  return row ? row.value : fallback;
}

export function setSetting(key, value) {
  getDb()
    .prepare(
      "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
    )
    .run(key, String(value));
}

export function allSettings() {
  const rows = getDb().prepare("SELECT key, value FROM settings").all();
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export function updateAdminPasswordSqlite(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const passhash = crypto.scryptSync(password, salt, 64).toString("hex");
  getDb().prepare("UPDATE admins SET passhash = ?, salt = ? WHERE id = 1").run(passhash, salt);
}

// --- Admin auth ---
export function createAdmin(username, password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const passhash = crypto.scryptSync(password, salt, 64).toString("hex");
  getDb()
    .prepare("INSERT OR IGNORE INTO admins (username, passhash, salt) VALUES (?, ?, ?)")
    .run(username, passhash, salt);
}

export function verifyAdmin(username, password) {
  const row = getDb()
    .prepare("SELECT * FROM admins WHERE username = ?")
    .get(username);
  if (!row) return false;
  const hash = crypto.scryptSync(password, row.salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(row.passhash));
}

export function hasAdmin() {
  return !!getDb().prepare("SELECT id FROM admins LIMIT 1").get();
}

export function adminSecret() {
  let secret = getSetting("admin_secret");
  if (!secret) {
    secret = crypto.randomBytes(32).toString("hex");
    setSetting("admin_secret", secret);
  }
  return process.env.ADMIN_SECRET || secret;
}

export function signToken(username) {
  const sig = crypto
    .createHmac("sha256", adminSecret())
    .update(username)
    .digest("hex");
  return `${Buffer.from(username).toString("base64")}.${sig}`;
}

export function verifyToken(token) {
  if (!token || !token.includes(".")) return false;
  const [b64, sig] = token.split(".");
  const username = Buffer.from(b64, "base64").toString();
  const expected = crypto
    .createHmac("sha256", adminSecret())
    .update(username)
    .digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}
