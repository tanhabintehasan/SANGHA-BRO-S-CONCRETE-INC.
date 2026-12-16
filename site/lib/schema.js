import { getSetting, getSettings } from "./content.js";
import { BUSINESS } from "./business.js";

const BASE = process.env.NEXT_PUBLIC_BASE_URL || "https://www.sanghabrosconcrete.com";

export async function orgSchema() {
  const s = await getSettings();
  const desc = await getSetting("schema_description");
  const type = await getSetting("schema_business_type", "GeneralContractor");
  const lat = await getSetting("schema_lat");
  const lng = await getSetting("schema_lng");
  const priceRange = await getSetting("schema_price_range");
  const founding = await getSetting("schema_founding_date");
  const gbp = await getSetting("schema_gbp_sameas");
  const sameAs = [gbp, s.facebook, s.instagram].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", type],
    "@id": `${BASE}/#organization`,
    name: s.business_name,
    logo: `${BASE}/images/logo.svg`,
    description: desc,
    telephone: s.phone,
    email: s.email,
    ...(s.founder_name
      ? { founder: { "@type": "Person", name: s.founder_name } }
      : {}),
    ...(s.founding_year ? { foundingDate: s.founding_year } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: s.street,
      addressLocality: s.city,
      addressRegion: s.province,
      postalCode: s.postal,
      addressCountry: "CA",
    },
    ...(lat && lng
      ? { geo: { "@type": "GeoCoordinates", latitude: Number(lat), longitude: Number(lng) } }
      : {}),
    ...(priceRange ? { priceRange } : {}),
    ...(founding ? { foundingDate: founding } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    areaServed: BUSINESS.serviceArea.map((name) => ({ "@type": "City", name })),
    openingHours: "Mo-Sa 07:00-19:00",
    knowsLanguage: ["en", "pa"],
  };
}

export async function localBusinessSchema() {
  const org = await orgSchema();
  const type = await getSetting("schema_business_type", "GeneralContractor");
  return { ...org, "@type": type, "@id": `${BASE}/#localbusiness` };
}

export function serviceSchema(service, pagePath) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.data?.h1 || service.name,
    serviceType: service.name,
    provider: { "@id": `${BASE}/#organization` },
    areaServed: BUSINESS.serviceArea.map((name) => ({ "@type": "City", name })),
    url: `${BASE}${pagePath}`,
  };
}

export function faqSchema(faqs) {
  if (!faqs || !faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${BASE}${it.href}`,
    })),
  };
}

export async function articleSchema(post, path) {
  const name = await getSetting("business_name", BUSINESS.name);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.h1,
    description: post.meta,
    author: { "@type": "Organization", name, url: `${BASE}/about` },
    publisher: { "@id": `${BASE}/#organization` },
    mainEntityOfPage: `${BASE}${path}`,
  };
}
