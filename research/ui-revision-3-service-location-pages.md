# REVISION 3 — Quote page, Where We Serve, 40 service×location pages (2026-12-05)

## 1. Header quote modal → dedicated /quote page
- The header "Get Free Quote" button no longer opens an undefined modal — it
  links to a purpose-built `/quote` page: pitch + trust badges + "what happens
  next" 4-step block + WhatsApp photo shortcut on the left, the Master Free
  Estimate form on the right. Footer CTA and mobile sticky bar also point to
  /quote. QuoteModal component deleted.

## 2. Service × Location pages (40 new pages)
- Route: `/locations/[city]/[service]` — 5 services × 8 cities, all
  prerendered (76 pages total in build).
- Keyword ownership (Phase 1 revision logged): each nested page owns
  "[service] [city]"; the city hub owns "concrete contractor [city]" and links
  down; the main service page keeps the head term. No cannibalization.
- Unique content per page — NOT spun:
  - Hand-written local angle per combo (`lib/seed/serviceLocations.js`, 40
    paragraphs citing real facts: Mississauga's $244 entrance permit class,
    Caledon septic/conservation screening, Milton's 2000s subdivisions,
    Etobicoke bungalow stock, Toronto's permit queue…)
  - City permit facts + city housing-stock paragraph
  - 2 city-unique FAQs + 4 service FAQs (6 per page)
- SEO per page: unique title ("Enlargement of Windows in Mississauga |
  Permits Handled, Free Written Quote"), meta description, canonical,
  Service + FAQPage + BreadcrumbList JSON-LD, hero image with localized alt,
  one Detailed Quote Form (city-tagged lead), "more in this city" +
  "same service in other cities" internal link blocks.

## 3. Where We Serve section (home)
- Rebuilt: intro + GTA map + 8 city cards, each linking to the city hub and
  its top service×city pages (24 deep links from the home page).

## 4. Business location in footer
- Full NAP block + OpenStreetMap embed (no API key) + Google Maps
  "Get directions" link for 8 Huttonville Dr, Brampton.

## 5. Meta hygiene
- Removed duplicated brand suffix in titles (layout template appends the brand
  once); cleaned 10 seed titles.

## Verified (production build)
- 76/76 pages generated; all 40 combos spot-checked → 200.
- Nested page anatomy confirmed: 6 FAQs, 8 JSON-LD blocks, 1 form, unique
  angle text served.
- Detailed form POST from nested page → lead saved with city-tagged service
  name ("Concrete Slabs in Caledon").
- Sitemap: 69 URLs including all nested pages.
