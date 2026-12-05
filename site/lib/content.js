import { getDb, getSetting } from "./db.js";
import { seedIfEmpty } from "./seed/index.js";

function ensure() {
  seedIfEmpty();
  return getDb();
}

export function getPage(slug) {
  const db = ensure();
  const row = db.prepare("SELECT * FROM pages WHERE slug = ?").get(slug);
  if (!row) return null;
  return { ...row, faqs: JSON.parse(row.faqs || "[]") };
}

export function getService(slug) {
  const db = ensure();
  const row = db.prepare("SELECT * FROM services WHERE slug = ?").get(slug);
  if (!row) return null;
  return { ...row, data: JSON.parse(row.data || "{}") };
}

export function getLocation(slug) {
  const db = ensure();
  const row = db.prepare("SELECT * FROM locations WHERE slug = ?").get(slug);
  if (!row) return null;
  return { ...row, data: JSON.parse(row.data || "{}") };
}

export function listServices(activeOnly = true) {
  const db = ensure();
  return db
    .prepare(
      `SELECT * FROM services ${activeOnly ? "WHERE active = 1" : ""} ORDER BY sort, name`
    )
    .all()
    .map((r) => ({ ...r, data: JSON.parse(r.data || "{}") }));
}

export function listLocations(activeOnly = true) {
  const db = ensure();
  return db
    .prepare(
      `SELECT * FROM locations ${activeOnly ? "WHERE active = 1" : ""} ORDER BY sort, name`
    )
    .all()
    .map((r) => ({ ...r, data: JSON.parse(r.data || "{}") }));
}

export function listBlogPosts() {
  const db = ensure();
  return db
    .prepare(
      "SELECT * FROM pages WHERE slug LIKE 'blog/%' ORDER BY slug DESC"
    )
    .all()
    .map((r) => ({ ...r, faqs: JSON.parse(r.faqs || "[]") }));
}

export function getSettings() {
  ensure();
  return {
    business_name: getSetting("business_name"),
    phone: getSetting("phone"),
    whatsapp: getSetting("whatsapp"),
    email: getSetting("email"),
    street: getSetting("street"),
    city: getSetting("city"),
    province: getSetting("province"),
    postal: getSetting("postal"),
    hours: getSetting("hours"),
    gbp_link: getSetting("gbp_link"),
    facebook: getSetting("facebook"),
    instagram: getSetting("instagram"),
    logo_text: getSetting("logo_text"),
  };
}

export function phoneHref(phone) {
  return "+1" + String(phone).replace(/\D/g, "");
}

export function waNumber(wa) {
  return String(wa).replace(/\D/g, "");
}

export function waLink(message) {
  const prefill =
    message ||
    "Hi SANGHA BRO'S CONCRETE INC., I'd like a free quote. I can send 3 photos of my project.";
  return `https://wa.me/${waNumber(getSetting("whatsapp", "12268832185"))}?text=${encodeURIComponent(prefill)}`;
}

export function fullAddress() {
  return `${getSetting("street")}, ${getSetting("city")}, ${getSetting("province")} ${getSetting("postal")}`;
}
