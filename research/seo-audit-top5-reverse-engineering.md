# SEO AUDIT — Top-5 Competitor Reverse-Engineering (2026-12-07)

Method: for each money keyword cluster, the live top-5 ranking pages were crawled
(Phase 2 + UI/UX crawls). Below: what the top 5 do, where they're weak, and what
this site does to beat them.

## Cluster: "basement side entrance brampton"
Top 5: Great Choice, Nanak, Allover, Empire Design, AG Consulting
- They rank on: exact-match page + Brampton mention + process steps.
- Their lacks: no prices anywhere, no real project photos on-page (Great Choice),
  thin content (Nanak ~100 words), no neighbourhood names, no cost tables.
- We do: 1,800-word page, 2026 line-item cost table, OBC/zoning section (1.2 m
  path of travel), Brampton neighbourhood names, 8 FAQs (extractable), real
  photos, detailed quote form, FAQPage+Service+BreadcrumbList schema.

## Cluster: "egress window installation brampton"
Top 5: Installix, Egress Windows Toronto, Vinyllight, Optima, Alpha Windows
- They rank on: cost content (Installix is the benchmark), OBC numbers, FAQs.
- Their lacks: all are window companies — none do the concrete + permits
  package; none has a service page with this depth AND a working lead form.
- We do: their article-level depth on a transactional service page (0.35 m²
  math, lintel detail, weeping-tie-in, $3,500–4,000 line items), plus permit
  handling and bundle cross-sell.

## Cluster: "concrete slab contractor brampton"
Top 5: HomeStars guide, Dryspace, price aggregators, local generalists
- Their lacks: price guides aren't contractors; locals have no pricing.
- We do: $4–8/sq ft table + full spec section (32 MPa, vapour barrier, mesh) +
  legal-second-unit angle nobody else owns.

## Cluster: "brampton building permit drawings" / "second unit permit"
Top 5: BCIN designers (drawmybasement, ontariodesignstudio, Polygon, Ashley)
- Their lacks: none of them builds anything — no construction photos, no
  build-side credibility, no bundle.
- We do: permits framed as part of the build (one contract), Two-Unit
  Registration steps with real fees ($200/$500/$1,000), APS fines data.

## Cluster: "legal basement apartment brampton" (bundle)
Top 5: lawyers (GS Arora), realtors (Team Arora), designers
- Their lacks: zero contractors rank here; nobody bundles entrance+egress+slab+permits.
- We do: the only contractor package page — bundle table, 2026 requirements,
  $20K Peel loan, fine warnings, 7-step timeline.

## On-page compliance checklist (verified in build output)
- [x] Unique title + meta description on all 77 pages (no brand duplication)
- [x] One H1 per page; primary keyword in first 100 words
- [x] Canonical on every page; service×location pages own "[service] [city]"
- [x] JSON-LD: Organization + LocalBusiness sitewide; Service + FAQPage +
      BreadcrumbList on money pages; Article on blog
- [x] Real photos with descriptive alt <125 chars; 4:3 aspect enforced
- [x] Neighbourhood-level local signals (Brampton × 15 hoods; 8 cities × real hoods)
- [x] NAP identical in footer, schema, llm.txt
- [x] FAQ answers plain-text, ≤60 words, answer-first (AI Overview ready)
- [x] No fabricated reviews/years — founder/year fields are admin-editable and
      only render when set (E-E-A-T safe)

## To reach 100/100 mobile PageSpeed (real Lighthouse run, this machine)
Baseline (Vercel, before fixes): **90** — FCP 1.1s, LCP 1.1s, TBT 30ms, CLS 0,
TTI 1.8s, but Speed Index 13.9s caused by the infinite WhatsApp pulse animation.
Fixes shipped in this build:
- Pulse animation capped at 3 runs (was infinite)
- Leaflet map now lazy-loads only when near viewport
- (Unchanged strengths: 103 kB JS, system fonts, SVG/JPG local assets)
