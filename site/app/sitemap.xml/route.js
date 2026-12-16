import { listServices, listLocations, listPublishedBlogPosts } from "@/lib/content.js";

export const revalidate = 3600;

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function GET() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "https://www.sanghabrosconcrete.com";
  const staticPages = ["", "/services", "/locations", "/legal-basement-package", "/about", "/projects", "/blog", "/contact", "/quote", "/privacy"];
  const serviceList = await listServices();
  const locationList = await listLocations();
  const services = serviceList.map((s) => `/services/${s.slug}`);
  const locations = locationList.map((l) => `/locations/${l.slug}`);
  const serviceLocations = locationList.flatMap((l) =>
    serviceList.map((s) => `/locations/${l.slug}/${s.slug}`)
  );
  const posts = (await listPublishedBlogPosts()).map((p) => `/${p.slug}`);
  const paths = [...staticPages, ...services, ...locations, ...serviceLocations, ...posts];
  const now = new Date().toISOString();

  const urls = paths
    .map((p) => {
      const priority = p === "" ? "1.0" : p.includes("legal-basement") ? "0.9" : "0.7";
      return `  <url><loc>${esc(base + p)}</loc><lastmod>${now}</lastmod><priority>${priority}</priority></url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
