# UI/UX REVISION 2 — Real photos + hero quote form (2026-12-05)

Driver: replace illustration placeholders with real photos (copyright-safe),
adopt Bano/Cleannit hero-quote-form pattern, implement findings from the
10-competitor UI/UX crawl (`research/competitor-ui-ux-analysis.md`).

## 1. Real photos (no copyright risk)
- 11 photos sourced via the Openverse API (Creative Commons, commercial use
  allowed) from Flickr/Wikimedia contributors. Full attribution table:
  `site/public/images/CREDITS.md`.
- Every image was **visually reviewed before selection** — 7 first-pass
  downloads were rejected (railway stairs, B&W archive photo, church,
  US-branded worker, Japanese signage, panorama strips, English manor) and
  replaced with curated candidates.
- Final set: mini excavator (hero), concrete steps (side entrance), steel
  entry door (side door), window-well cover (egress), concrete pour over rebar
  (slabs), blueprints (permits), renovated basement interior (package),
  worker cutting steel (about), suburban GTA house (contact), crew slab pour
  (projects), ready-mix plant (blog).
- Only two graphics remain SVG by design: the GTA service-area map and the
  legal-package diagram (functional diagrams, not decoration).
- Descriptive filenames + alt text maintained for SEO; aspect ratio 4:3
  enforced in CSS for consistent card layout.

## 2. Hero quote form (strict requirement — Bano + Cleannit pattern)
- Homepage hero is now: pitch + trust badges + stat counters on the left,
  the Master "Free Estimate" form card on the right — above the fold, one
  form on the page (the old bottom estimate section was removed).
- Service/location/bundle pages keep their single Detailed 3-step form at the
  bottom (Master Prompt Phase 4 requirement preserved).

## 3. Competitor-derived improvements implemented
From `competitor-ui-ux-analysis.md` (all 10 competitors crawled):
- **Comparison table** "SANGHA BRO'S vs. a typical concrete contractor"
  (Cleannit pattern) — factual rows only.
- **"After the site visit, you get it in writing"** estimate-promise block
  (KS Kalsi pattern).
- **"The family behind the name"** team block on About (KS Kalsi pattern) —
  role-based, no fabricated names; owner adds real names/photos via admin.
- Stat counters kept truthful (5 services / 9 cities / 1 permit track /
  100% written quotes) — no invented years or review counts (E-E-A-T).

## 4. Verified (clean production build)
- Every route 200; all 11 jpgs serve 200; zero references to deleted SVGs.
- Photos per page: home 7, services 4, locations 3+, projects 24, blog 8.
- Exactly 1 form panel per page; hero form POST tested OK.
- Note for ops: fully stop old `next start` processes before restarting —
  Windows keeps them holding port 3000, serving stale builds (caused stale
  .svg markup to persist until processes were killed).
