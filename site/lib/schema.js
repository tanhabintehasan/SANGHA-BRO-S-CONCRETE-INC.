import { getSetting, getDb } from "./db.js";
import { listServices, listLocations } from "./content.js";
import { BUSINESS } from "./business.js";

const BASE = process.env.NEXT_PUBLIC_BASE_URL || "";

export function orgSchema() {
  const db = getDb();
  const s = Object.fromEntries(
    db.prepare("SELECT key, value FROM settings").all().map((r) => [r.key, r.value])
  );
  const sameAs = [s.schema_gbp_sameas, s.facebook, s.instagram].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", s.schema_business_type || "GeneralContractor"],
    "@id": `${BASE}/#organization`,
    name: s.business_name,
    description: s.schema_description,
    telephone: s.phone,
    email: s.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: s.street,
      addressLocality: s.city,
      addressRegion: s.province,
      postalCode: s.postal,
      addressCountry: "CA",
    },
    ...(s.schema_lat && s.schema_lng
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: Number(s.schema_lat),
            longitude: Number(s.schema_lng),
          },
        }
      : {}),
    ...(s.schema_price_range ? { priceRange: s.schema_price_range } : {}),
    ...(s.schema_founding_date ? { foundingDate: s.schema_founding_date } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    areaServed: BUSINESS.serviceArea.map((name) => ({
      "@type": "City",
      name,
    })),
    openingHours: "Mo-Sa 07:00-19:00",
    knowsLanguage: ["en", "pa"],
  };
}

export function localBusinessSchema() {
  const org = orgSchema();
  return {
    ...org,
    "@type": getSetting("schema_business_type", "GeneralContractor"),
    "@id": `${BASE}/#localbusiness`,
  };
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

export function articleSchema(post, path) {
  const s = getSetting("business_name", BUSINESS.name);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.h1,
    description: post.meta,
    author: {
      "@type": "Organization",
      name: s,
      url: `${BASE}/about`,
    },
    publisher: { "@id": `${BASE}/#organization` },
    mainEntityOfPage: `${BASE}${path}`,
  };
}
