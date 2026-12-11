// Async content facade — Supabase when configured, local SQLite otherwise.
import * as sqlite from "./db.js";
import * as supa from "./supa.js";
import { seedIfEmpty } from "./seed/index.js";

export function useSupa() {
  return supa.supaReady();
}

async function ensure() {
  await seedIfEmpty();
}

export async function getPage(slug) {
  await ensure();
  if (useSupa()) {
    const row = await supa.getPageRow(slug);
    return row ? { ...row, faqs: row.faqs || [] } : null;
  }
  const row = sqlite.getDb().prepare("SELECT * FROM pages WHERE slug = ?").get(slug);
  return row ? { ...row, faqs: JSON.parse(row.faqs || "[]") } : null;
}

export async function listPageRows() {
  await ensure();
  if (useSupa()) return supa.listPageRows();
  return sqlite.getDb().prepare("SELECT slug, title, h1 FROM pages ORDER BY slug").all();
}

export async function getService(slug) {
  await ensure();
  if (useSupa()) return supa.getRowBySlug("services", slug);
  const row = sqlite.getDb().prepare("SELECT * FROM services WHERE slug = ?").get(slug);
  return row ? { ...row, data: JSON.parse(row.data || "{}") } : null;
}

export async function getLocation(slug) {
  await ensure();
  if (useSupa()) return supa.getRowBySlug("locations", slug);
  const row = sqlite.getDb().prepare("SELECT * FROM locations WHERE slug = ?").get(slug);
  return row ? { ...row, data: JSON.parse(row.data || "{}") } : null;
}

export async function listServices(activeOnly = true) {
  await ensure();
  if (useSupa()) return supa.listRows("services", activeOnly);
  return sqlite
    .getDb()
    .prepare(`SELECT * FROM services ${activeOnly ? "WHERE active = 1" : ""} ORDER BY sort, name`)
    .all()
    .map((r) => ({ ...r, data: JSON.parse(r.data || "{}") }));
}

export async function listLocations(activeOnly = true) {
  await ensure();
  if (useSupa()) return supa.listRows("locations", activeOnly);
  return sqlite
    .getDb()
    .prepare(`SELECT * FROM locations ${activeOnly ? "WHERE active = 1" : ""} ORDER BY sort, name`)
    .all()
    .map((r) => ({ ...r, data: JSON.parse(r.data || "{}") }));
}

export async function listBlogPosts() {
  await ensure();
  if (useSupa()) return supa.listBlogRows();
  return sqlite
    .getDb()
    .prepare("SELECT * FROM pages WHERE slug LIKE 'blog/%' ORDER BY slug DESC")
    .all()
    .map((r) => ({ ...r, faqs: JSON.parse(r.faqs || "[]") }));
}

export async function getSetting(key, fallback = "") {
  await ensure();
  if (useSupa()) return supa.getSetting(key, fallback);
  return sqlite.getSetting(key, fallback);
}

export async function setSetting(key, value) {
  await ensure();
  if (useSupa()) return supa.setSetting(key, value);
  return sqlite.setSetting(key, value);
}

export async function getSettings() {
  await ensure();
  const g = (k) => getSettingPlain(k);
  async function getSettingPlain(k) {
    if (useSupa()) return supa.getSetting(k, "");
    return sqlite.getSetting(k, "");
  }
  const keys = [
    "business_name", "phone", "whatsapp", "email", "street", "city",
    "province", "postal", "hours", "gbp_link", "facebook", "instagram",
    "logo_text", "founder_name", "founding_year", "notify_emails",
  ];
  const out = {};
  for (const k of keys) out[k] = await getSettingPlain(k);
  return out;
}

export function phoneHref(phone) {
  return "+1" + String(phone).replace(/\D/g, "");
}

export async function waLink(message) {
  const prefill =
    message ||
    "Hi SANGHA BRO'S CONCRETE INC., I'd like a free quote. I can send 3 photos of my project.";
  const wa = await getSetting("whatsapp", "12268832185");
  return `https://wa.me/${String(wa).replace(/\D/g, "")}?text=${encodeURIComponent(prefill)}`;
}

export async function fullAddress() {
  const [street, city, province, postal] = await Promise.all([
    getSetting("street"), getSetting("city"), getSetting("province"), getSetting("postal"),
  ]);
  return `${street}, ${city}, ${province} ${postal}`;
}

// Blog scheduling — dates live in seed data; posts publish automatically as dates pass
import { ALL_BLOG30 } from "./seed/index.js";

const DATE_MAP = Object.fromEntries(ALL_BLOG30.map((b) => [b.slug, b.date]));
const IMAGE_MAP = Object.fromEntries(ALL_BLOG30.map((b) => [b.slug, b.image]));
const ALT_MAP = Object.fromEntries(ALL_BLOG30.map((b) => [b.slug, b.imageAlt]));

export function getBlogDateMap() {
  return DATE_MAP;
}
export function getBlogImage(slug) {
  return IMAGE_MAP[slug] || null;
}
export function getBlogImageAlt(slug) {
  return ALT_MAP[slug] || null;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function isBlogPublished(slug) {
  const d = DATE_MAP[slug];
  return !d || d <= today();
}

export async function listPublishedBlogPosts() {
  const posts = await listBlogPosts();
  return posts.filter((p) => isBlogPublished(p.slug.replace("blog/", "")));
}

// Auth passthroughs (async)
export async function verifyAdmin(u, p) {  await ensure();
  return useSupa() ? supa.verifyAdmin(u, p) : sqlite.verifyAdmin(u, p);
}
export async function signToken(u) {
  return useSupa() ? supa.signToken(u) : sqlite.signToken(u);
}
export async function verifyToken(t) {
  return useSupa() ? supa.verifyToken(t) : sqlite.verifyToken(t);
}
export async function updateAdminPassword(p) {
  await ensure();
  return useSupa() ? supa.updateAdminPassword(p) : sqlite.updateAdminPasswordSqlite(p);
}

// --- Admin / leads facade ---

export async function allSettingsAdmin() {
  await ensure();
  return useSupa() ? supa.allSettings() : sqlite.allSettings();
}

export async function savePage(slug, { title, meta, h1, intro, body, faqs }) {
  await ensure();
  if (useSupa()) return supa.updatePageRow(slug, { title, meta, h1, intro, body, faqs });
  sqlite
    .getDb()
    .prepare("UPDATE pages SET title = ?, meta = ?, h1 = ?, intro = ?, body = ?, faqs = ? WHERE slug = ?")
    .run(title, meta, h1, intro, body, JSON.stringify(faqs || []), slug);
}

export async function saveContentRow(kind, { original_slug, slug, name, sort, data }) {
  await ensure();
  const table = kind === "location" ? "locations" : "services";
  if (useSupa()) {
    if (original_slug) {
      const existing = await supa.getRowBySlug(table, original_slug);
      await supa.upsertRow(table, {
        slug, name, sort,
        active: existing ? existing.active : true,
        data,
      });
    } else {
      await supa.upsertRow(table, { slug, name, sort, active: true, data });
    }
    return;
  }
  const db = sqlite.getDb();
  if (original_slug) {
    db.prepare(`UPDATE ${table} SET slug = ?, name = ?, sort = ?, data = ? WHERE slug = ?`)
      .run(slug, name, sort, JSON.stringify(data), original_slug);
  } else {
    db.prepare(`INSERT OR REPLACE INTO ${table} (slug, name, sort, active, data) VALUES (?, ?, ?, 1, ?)`)
      .run(slug, name, sort, JSON.stringify(data));
  }
}

export async function toggleContentRow(kind, slug) {
  await ensure();
  const table = kind === "location" ? "locations" : "services";
  if (useSupa()) return supa.toggleRow(table, slug);
  sqlite.getDb().prepare(`UPDATE ${table} SET active = 1 - active WHERE slug = ?`).run(slug);
}

export async function deleteContentRow(kind, slug) {
  await ensure();
  const table = kind === "location" ? "locations" : "services";
  if (useSupa()) return supa.deleteRow(table, slug);
  sqlite.getDb().prepare(`DELETE FROM ${table} WHERE slug = ?`).run(slug);
}

export async function createLead(lead) {
  await ensure();
  if (useSupa()) {
    const row = await supa.insertLead(lead);
    return row?.id;
  }
  const result = sqlite
    .getDb()
    .prepare(
      `INSERT INTO leads (type, service, name, phone, email, message, address, details)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      lead.type, lead.service, lead.name, lead.phone, lead.email,
      lead.message || "", lead.address || "", JSON.stringify(lead.details || {})
    );
  return Number(result.lastInsertRowid);
}

export async function attachLeadPhotos(leadId, paths) {
  await ensure();
  if (useSupa()) return supa.updateLead(leadId, { photos: paths });
  sqlite.getDb().prepare("UPDATE leads SET photos = ? WHERE id = ?").run(JSON.stringify(paths), leadId);
}

export async function listLeads(filters = {}) {
  await ensure();
  if (useSupa()) return supa.listLeads(filters);
  let sql = "SELECT * FROM leads WHERE 1=1";
  const args = [];
  if (filters.service) { sql += " AND service = ?"; args.push(filters.service); }
  if (filters.type) { sql += " AND type = ?"; args.push(filters.type); }
  sql += " ORDER BY id DESC";
  return sqlite.getDb().prepare(sql).all(...args);
}

export async function setLeadStatus(id, status) {
  await ensure();
  if (useSupa()) return supa.updateLead(id, { status });
  sqlite.getDb().prepare("UPDATE leads SET status = ? WHERE id = ?").run(status, id);
}

export async function leadStats() {
  await ensure();
  if (useSupa()) return supa.leadStats();
  const db = sqlite.getDb();
  return {
    total: db.prepare("SELECT COUNT(*) c FROM leads").get().c,
    fresh: db.prepare("SELECT COUNT(*) c FROM leads WHERE status = 'New'").get().c,
    master: db.prepare("SELECT COUNT(*) c FROM leads WHERE type = 'master'").get().c,
    detailed: db.prepare("SELECT COUNT(*) c FROM leads WHERE type = 'detailed'").get().c,
  };
}

export async function leadServiceNames() {
  await ensure();
  if (useSupa()) return supa.leadServiceNames();
  return sqlite.getDb().prepare("SELECT DISTINCT service FROM leads WHERE service != ''").all().map((r) => r.service);
}

export async function tableCounts() {
  await ensure();
  if (useSupa()) return supa.tableCounts();
  const db = sqlite.getDb();
  return {
    pages: db.prepare("SELECT COUNT(*) c FROM pages").get().c,
    services: db.prepare("SELECT COUNT(*) c FROM services WHERE active = 1").get().c,
    locations: db.prepare("SELECT COUNT(*) c FROM locations WHERE active = 1").get().c,
  };
}
