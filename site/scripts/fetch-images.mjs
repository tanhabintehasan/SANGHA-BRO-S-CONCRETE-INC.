// Downloads openly-licensed (CC) real photos from Openverse for each page topic.
// Writes to public/images/ and records attribution in public/images/CREDITS.md.
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "images");
fs.mkdirSync(OUT, { recursive: true });

const QUERIES = [
  ["hero-side-entrance-brampton.jpg", "excavator digging house foundation", "Excavator digging beside a house foundation for a basement side entrance"],
  ["service-basement-side-entrance.jpg", "concrete stairs construction formwork", "Poured concrete stairs under construction for a below-grade basement entrance"],
  ["service-side-door-installation.jpg", "steel entry door installation house", "Steel side entry door being installed on a house"],
  ["service-egress-windows.jpg", "basement window well installation", "Basement egress window with window well on a foundation wall"],
  ["service-concrete-slabs.jpg", "concrete pouring floor slab", "Workers pouring and screeding a concrete floor slab"],
  ["service-city-permits.jpg", "construction blueprints hard hat", "Construction blueprints and drawings for a building permit"],
  ["legal-basement-package.jpg", "basement renovation construction", "Basement renovation in progress for a legal second unit"],
  ["about-family-crew-brampton.jpg", "construction workers crew portrait", "Construction crew on a residential job site"],
  ["contact-office-brampton.jpg", "suburban house canada street", "Suburban detached house street in the Greater Toronto Area"],
  ["projects-concrete-work.jpg", "concrete finishing trowel", "Finishing freshly poured concrete with a trowel"],
  ["blog-concrete-cost.jpg", "concrete mixer truck pouring", "Concrete mixer truck pouring concrete on a job site"],
  ["blog-basement-window.jpg", "basement window house exterior", "Basement window on the exterior of a house foundation"],
];

const credits = ["# Image Credits — all photos openly licensed via Openverse (https://openverse.org)\n"];

async function searchAndDownload([file, query, alt]) {
  const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&license_type=commercial&page_size=10`;
  const res = await fetch(url, { headers: { "User-Agent": "sangha-bros-site-build/1.0" } });
  if (!res.ok) throw new Error(`Openverse ${res.status} for "${query}"`);
  const data = await res.json();
  const pick = (data.results || []).find((r) => r.width >= 800 && r.url) || data.results?.[0];
  if (!pick) throw new Error(`No results for "${query}"`);
  const imgRes = await fetch(pick.url, { headers: { "User-Agent": "sangha-bros-site-build/1.0" } });
  if (!imgRes.ok) throw new Error(`Download ${imgRes.status} for "${query}"`);
  const buf = Buffer.from(await imgRes.arrayBuffer());
  if (buf.length < 8000) throw new Error(`Image too small for "${query}" (${buf.length}b)`);
  fs.writeFileSync(path.join(OUT, file), buf);
  credits.push(
    `- **${file}** — "${pick.title || query}" by ${pick.creator || "unknown"}, license ${pick.license} ${pick.license_version || ""}, source: ${pick.foreign_landing_url}`
  );
  console.log(`OK ${file} (${Math.round(buf.length / 1024)} KB) <- ${pick.foreign_landing_url}`);
}

for (const item of QUERIES) {
  try {
    await searchAndDownload(item);
  } catch (e) {
    console.error(`FAIL ${item[0]}: ${e.message}`);
  }
}

fs.writeFileSync(path.join(OUT, "CREDITS.md"), credits.join("\n") + "\n");
console.log("Credits written.");
