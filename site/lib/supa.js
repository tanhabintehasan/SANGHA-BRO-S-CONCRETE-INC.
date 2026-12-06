// Supabase (PostgREST) data layer — used when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set.
// Server-side only: the service role key must never reach the client.
import crypto from "node:crypto";

const SUPA_URL = process.env.SUPABASE_URL;
const SUPA_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supaReady() {
  return Boolean(SUPA_URL && SUPA_KEY);
}

// Short-TTL in-memory cache — collapses dozens of sequential REST calls into a
// few per render (matches the 60s ISR window).
const cache = new Map();
async function cached(key, fn, ttl = 60_000) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.t < ttl) return hit.v;
  const v = await fn();
  cache.set(key, { t: Date.now(), v });
  return v;
}
export function invalidateCache() {
  cache.clear();
}

const baseHeaders = () => ({
  apikey: SUPA_KEY,
  Authorization: `Bearer ${SUPA_KEY}`,
  "Content-Type": "application/json",
});

async function req(path, opts = {}) {
 
  const res = await fetch(`${SUPA_URL}/rest/v1/${path}`, {
    ...opts,
    headers: { ...baseHeaders(), ...(opts.headers || {}) },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

async function upsert(table, rows) {
  return req(table, {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify(Array.isArray(rows) ? rows : [rows]),
  });
}

// --- Settings ---
export async function getSetting(key, fallback = "") {
  const rows = await cached("settings", () => req("settings?select=key,value"));
  const found = (rows || []).find((r) => r.key === key);
  return found ? found.value ?? fallback : fallback;
}

export async function setSetting(key, value) {
  await upsert("settings", { key, value: String(value) });
  cache.delete("settings");
}

export async function allSettings() {
  const rows = await cached("settings", () => req("settings?select=key,value"));
  return Object.fromEntries((rows || []).map((r) => [r.key, r.value]));
}

// --- Pages ---
export async function getPageRow(slug) {
  const rows = await cached("pages", () => req("pages?select=*"));
  return (rows || []).find((r) => r.slug === slug) || null;
}

export async function listBlogRows() {
  const rows = await cached("pages", () => req("pages?select=*"));
  return (rows || []).filter((r) => r.slug.startsWith("blog/")).sort((a, b) => b.slug.localeCompare(a.slug));
}

export async function listPageRows() {
  const rows = await cached("pages", () => req("pages?select=slug,title,h1"));
  return (rows || []).sort((a, b) => a.slug.localeCompare(b.slug));
}

export async function updatePageRow(slug, fields) {
  await req(`pages?slug=eq.${encodeURIComponent(slug)}`, {
    method: "PATCH",
    body: JSON.stringify(fields),
  });
  cache.delete("pages");
}

// --- Services / Locations ---
export async function getRowBySlug(table, slug) {
  const rows = await listRows(table, false);
  return (rows || []).find((r) => r.slug === slug) || null;
}

export async function listRows(table, activeOnly = true) {
  const rows = await cached(table, () => req(`${table}?select=*`));
  return (rows || [])
    .filter((r) => !activeOnly || r.active)
    .sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0) || String(a.name).localeCompare(b.name));
}

export async function upsertRow(table, row) {
  await upsert(table, row);
  cache.delete(table);
}

export async function toggleRow(table, slug) {
  const row = await getRowBySlug(table, slug);
  if (!row) return;
  await req(`${table}?slug=eq.${encodeURIComponent(slug)}`, {
    method: "PATCH",
    body: JSON.stringify({ active: !row.active }),
  });
  cache.delete(table);
}

export async function deleteRow(table, slug) {
  await req(`${table}?slug=eq.${encodeURIComponent(slug)}`, { method: "DELETE" });
  cache.delete(table);
}

// --- Leads ---
export async function insertLead(lead) {
  const rows = await req("leads", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(lead),
  });
  return rows?.[0];
}

export async function updateLead(id, fields) {
  await req(`leads?id=eq.${id}`, { method: "PATCH", body: JSON.stringify(fields) });
}

export async function listLeads({ service, type } = {}) {
  let q = "leads?select=*&order=id.desc";
  if (service) q += `&service=eq.${encodeURIComponent(service)}`;
  if (type) q += `&type=eq.${encodeURIComponent(type)}`;
  return req(q);
}

export async function leadStats() {
  const all = await req("leads?select=type,status");
  return {
    total: all.length,
    fresh: all.filter((l) => l.status === "New").length,
    master: all.filter((l) => l.type === "master").length,
    detailed: all.filter((l) => l.type === "detailed").length,
  };
}

export async function leadServiceNames() {
  const rows = await req("leads?select=service&service=neq.");
  return [...new Set((rows || []).map((r) => r.service).filter(Boolean))];
}

export async function tableCounts() {
  const [pages, services, locations] = await Promise.all([
    req("pages?select=slug"),
    req("services?select=slug&active=eq.true"),
    req("locations?select=slug&active=eq.true"),
  ]);
  return { pages: pages.length, services: services.length, locations: locations.length };
}

// --- Admin auth ---
export async function createAdmin(username, password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const passhash = crypto.scryptSync(password, salt, 64).toString("hex");
  await upsert("admins", { username, passhash, salt });
}

export async function verifyAdmin(username, password) {
  const rows = await req(`admins?select=*&username=eq.${encodeURIComponent(username)}`);
  const row = rows?.[0];
  if (!row) return false;
  const hash = crypto.scryptSync(password, row.salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(row.passhash));
}

export async function hasAdmin() {
  const rows = await req("admins?select=id&limit=1");
  return rows?.length > 0;
}

export async function updateAdminPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const passhash = crypto.scryptSync(password, salt, 64).toString("hex");
  await req("admins?id=eq.1", { method: "PATCH", body: JSON.stringify({ passhash, salt }) });
}

export async function adminSecret() {
  let secret = await getSetting("admin_secret");
  if (!secret) {
    secret = crypto.randomBytes(32).toString("hex");
    await setSetting("admin_secret", secret);
  }
  return process.env.ADMIN_SECRET || secret;
}

export async function signToken(username) {
  const secret = await adminSecret();
  const sig = crypto.createHmac("sha256", secret).update(username).digest("hex");
  return `${Buffer.from(username).toString("base64")}.${sig}`;
}

export async function verifyToken(token) {
  if (!token || !token.includes(".")) return false;
  const [b64, sig] = token.split(".");
  const username = Buffer.from(b64, "base64").toString();
  const secret = await adminSecret();
  const expected = crypto.createHmac("sha256", secret).update(username).digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}
