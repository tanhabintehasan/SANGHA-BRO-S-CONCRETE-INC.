import * as sqlite from "../db.js";
import * as supa from "../supa.js";
import { SEED_SERVICES } from "./services.js";
import { SEED_LOCATIONS } from "./locations.js";
import { SEED_PAGES } from "./pages.js";
import { SEED_BLOG } from "./blog.js";
import { BLOG30, BLOG30B } from "./blog30.js";
import { BLOG30C } from "./blog30b.js";

export const ALL_BLOG30 = [...BLOG30, ...BLOG30B, ...BLOG30C];

const DEFAULT_SETTINGS = {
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
  notify_emails: "mohammadmuslimbenhasan@gmail.com, sanghabrosconcrete@gmail.com",
  founder_name: "",
  founding_year: "",
  schema_business_type: "GeneralContractor",
  schema_description:
    "Family-owned concrete contractor in Brampton, ON specializing in basement side entrances, egress windows, concrete slabs, side doors and city permit handling across the GTA.",
  schema_price_range: "$$",
  schema_lat: "43.7315",
  schema_lng: "-79.7624",
  schema_founding_date: "",
  schema_gbp_sameas: "",
};

let seeded = false;

export async function seedIfEmpty() {
  if (seeded) return;
  if (supa.supaReady()) {
    await seedSupa();
  } else {
    seedSqlite();
  }
  await seedV2Neighbourhoods();
  await seedV3Blog();
  await seedV4Brand();
  seeded = true;
}

// v4: brand-name optimization on home + about (upsert those two pages only)
async function seedV4Brand() {
  const flagKey = "seeded_v4";
  const targets = SEED_PAGES.filter((p) => p.slug === "home" || p.slug === "about");
  if (supa.supaReady()) {
    if (await supa.getSetting(flagKey)) return;
    await supa.upsertRow(
      "pages",
      targets.map((p) => ({
        slug: p.slug,
        title: p.metaTitle,
        meta: p.meta || p.metaDesc || "",
        h1: p.h1,
        intro: p.intro || "",
        body: p.body || "",
        faqs: p.faqs || [],
      }))
    );
    await supa.setSetting(flagKey, "1");
  } else {
    if (sqlite.getSetting(flagKey)) return;
    const db = sqlite.getDb();
    for (const p of targets) {
      db.prepare(
        "UPDATE pages SET title = ?, meta = ?, h1 = ?, intro = ?, body = ?, faqs = ? WHERE slug = ?"
      ).run(
        p.metaTitle, p.meta || p.metaDesc || "", p.h1,
        p.intro || "", p.body || "", JSON.stringify(p.faqs || []), p.slug
      );
    }
    sqlite.setSetting(flagKey, "1");
  }
}

// v3: 30 scheduled blog posts (auto-publish as dates pass)
async function seedV3Blog() {
  const flagKey = "seeded_v3";
  const pages = ALL_BLOG30.map((b) => ({
    slug: `blog/${b.slug}`,
    title: b.title,
    meta: b.meta,
    h1: b.title,
    intro: b.excerpt,
    body: b.body,
    faqs: b.faqs || [],
  }));
  if (supa.supaReady()) {
    if (await supa.getSetting(flagKey)) return;
    await supa.upsertRow("pages", pages);
    await supa.setSetting(flagKey, "1");
  } else {
    if (sqlite.getSetting(flagKey)) return;
    const db = sqlite.getDb();
    const ins = db.prepare(
      "INSERT OR IGNORE INTO pages (slug, title, meta, h1, intro, body, faqs) VALUES (?, ?, ?, ?, ?, ?, ?)"
    );
    for (const p of pages) {
      ins.run(p.slug, p.title, p.meta, p.h1, p.intro, p.body, JSON.stringify(p.faqs));
    }
    sqlite.setSetting(flagKey, "1");
  }
}

// v2: add neighbourhood lists to locations (upsert — preserves other tables)
async function seedV2Neighbourhoods() {
  const flagKey = "seeded_v2";
  if (supa.supaReady()) {
    if (await supa.getSetting(flagKey)) return;
    await supa.upsertRow(
      "locations",
      SEED_LOCATIONS.map((l) => ({ slug: l.slug, name: l.name, sort: l.sort, active: true, data: l }))
    );
    await supa.setSetting(flagKey, "1");
  } else {
    if (sqlite.getSetting(flagKey)) return;
    const db = sqlite.getDb();
    const ins = db.prepare(
      "INSERT OR REPLACE INTO locations (slug, name, sort, active, data) VALUES (?, ?, ?, 1, ?)"
    );
    for (const l of SEED_LOCATIONS) ins.run(l.slug, l.name, l.sort, JSON.stringify(l));
    sqlite.setSetting(flagKey, "1");
  }
}

async function seedSupa() {
  const flag = await supa.getSetting("seeded_v1");
  if (flag) return;

  await supa.upsertRow("settings", Object.entries(DEFAULT_SETTINGS).map(([key, value]) => ({ key, value })));

  const pages = [
    ...SEED_PAGES.map((p) => ({
      slug: p.slug,
      title: p.metaTitle,
      meta: p.meta || p.metaDesc || "",
      h1: p.h1,
      intro: p.intro || "",
      body: p.body || "",
      faqs: p.faqs || [],
    })),
    ...SEED_BLOG.map((b) => ({
      slug: `blog/${b.slug}`,
      title: b.title,
      meta: b.meta,
      h1: b.title,
      intro: b.excerpt,
      body: b.body,
      faqs: b.faqs || [],
    })),
  ];
  await supa.upsertRow("pages", pages);

  await supa.upsertRow(
    "services",
    SEED_SERVICES.map((s) => ({ slug: s.slug, name: s.name, sort: s.sort, active: true, data: s }))
  );
  await supa.upsertRow(
    "locations",
    SEED_LOCATIONS.map((l) => ({ slug: l.slug, name: l.name, sort: l.sort, active: true, data: l }))
  );

  if (!(await supa.hasAdmin())) await supa.createAdmin("admin", "sangha2026");
  await supa.setSetting("seeded_v1", "1");
  console.log("[seed] Supabase seeded");
}

function seedSqlite() {
  const db = sqlite.getDb();
  if (sqlite.getSetting("seeded_v1")) return;

  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) sqlite.setSetting(k, v);

  const insPage = db.prepare(
    "INSERT OR IGNORE INTO pages (slug, title, meta, h1, intro, body, faqs) VALUES (?, ?, ?, ?, ?, ?, ?)"
  );
  for (const p of SEED_PAGES) {
    insPage.run(p.slug, p.metaTitle, p.meta || p.metaDesc || "", p.h1, p.intro || "", p.body || "", JSON.stringify(p.faqs || []));
  }
  for (const b of SEED_BLOG) {
    insPage.run(`blog/${b.slug}`, b.title, b.meta, b.title, b.excerpt, b.body, JSON.stringify(b.faqs || []));
  }

  const insService = db.prepare(
    "INSERT OR IGNORE INTO services (slug, name, sort, active, data) VALUES (?, ?, ?, 1, ?)"
  );
  for (const s of SEED_SERVICES) insService.run(s.slug, s.name, s.sort, JSON.stringify(s));

  const insLocation = db.prepare(
    "INSERT OR IGNORE INTO locations (slug, name, sort, active, data) VALUES (?, ?, ?, 1, ?)"
  );
  for (const l of SEED_LOCATIONS) insLocation.run(l.slug, l.name, l.sort, JSON.stringify(l));

  if (!sqlite.hasAdmin()) sqlite.createAdmin("admin", "sangha2026");
  sqlite.setSetting("seeded_v1", "1");
}
