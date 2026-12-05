import { getDb, setSetting, getSetting, hasAdmin, createAdmin } from "../db.js";
import { SEED_SERVICES } from "./services.js";
import { SEED_LOCATIONS } from "./locations.js";
import { SEED_PAGES } from "./pages.js";
import { SEED_BLOG } from "./blog.js";

export function seedIfEmpty() {
  const db = getDb();
  if (getSetting("seeded_v1")) return;

  // Global settings (editable in Admin → Settings)
  const defaults = {
    business_name: "SANGHA BRO'S CONCRETE INC.",
    phone: "226-883-2185",
    whatsapp: "12268832185",
    email: "sanghabrosconcrete@gmail.com",
    street: "8 Huttonville Dr",
    city: "Brampton",
    province: "ON",
    postal: "L6X 0C1",
    hours: "Mon–Sat · 7am–7pm",
    gbp_link: "",
    facebook: "",
    instagram: "",
    logo_text: "SANGHA BRO'S",
    // JSON-LD schema data (editable in Admin → Schema)
    schema_business_type: "GeneralContractor",
    schema_description:
      "Family-owned concrete contractor in Brampton, ON specializing in basement side entrances, egress windows, concrete slabs, side doors and city permit handling across the GTA.",
    schema_price_range: "$$",
    schema_lat: "43.7315",
    schema_lng: "-79.7624",
    schema_founding_date: "",
    schema_gbp_sameas: "",
  };
  for (const [k, v] of Object.entries(defaults)) setSetting(k, v);

  const insPage = db.prepare(
    "INSERT OR IGNORE INTO pages (slug, title, meta, h1, intro, body, faqs) VALUES (?, ?, ?, ?, ?, ?, ?)"
  );
  for (const p of SEED_PAGES) {
    insPage.run(
      p.slug,
      p.metaTitle,
      p.meta || p.metaDesc || "",
      p.h1,
      p.intro || "",
      p.body || "",
      JSON.stringify(p.faqs || [])
    );
  }
  for (const b of SEED_BLOG) {
    insPage.run(
      `blog/${b.slug}`,
      b.title,
      b.meta,
      b.title,
      b.excerpt,
      b.body,
      JSON.stringify(b.faqs || [])
    );
  }

  const insService = db.prepare(
    "INSERT OR IGNORE INTO services (slug, name, sort, active, data) VALUES (?, ?, ?, 1, ?)"
  );
  for (const s of SEED_SERVICES) {
    insService.run(s.slug, s.name, s.sort, JSON.stringify(s));
  }

  const insLocation = db.prepare(
    "INSERT OR IGNORE INTO locations (slug, name, sort, active, data) VALUES (?, ?, ?, 1, ?)"
  );
  for (const l of SEED_LOCATIONS) {
    insLocation.run(l.slug, l.name, l.sort, JSON.stringify(l));
  }

  // Default admin account (change password after first login)
  if (!hasAdmin()) createAdmin("admin", "sangha2026");

  setSetting("seeded_v1", "1");
}
