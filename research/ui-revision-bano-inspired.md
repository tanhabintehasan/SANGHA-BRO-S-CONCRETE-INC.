# UI/UX REVISION — Bano Electrical-inspired redesign (2026-12-05)

Reference: banoelectricalservices.com (Brampton trades site). Patterns adopted:
light professional theme, trust-badge rows, stat counters, numbered section
labels ("01 — What we do"), image-topped service cards, and a single clearly
defined "Free Estimate" form card per page.

## What changed

### 1. Form architecture — one defined form per page (was: 3 undefined)
- **Master "Free Estimate" form** — now exists ONLY on: Home (#estimate section),
  Contact page, and the header modal (opens on demand). Bano-style header:
  "Free Estimate — Booked in 30 seconds · we respond within one business day."
- **Detailed 3-step project form** — ONLY at the bottom of service pages,
  location pages, and the legal-basement package page, with visible step
  titles ("Step 1 of 3 — Project Details") and progress bar.
- **Footer form removed** — replaced with a CTA card (estimate button +
  WhatsApp button). This was the main source of the "3 forms on one page" problem.
- **Bug fix:** all form field IDs are now generated with React `useId()` —
  previously the footer form and page form shared duplicate IDs (`mq-name` etc.),
  which is invalid HTML and breaks label focus. Fixed.

### 2. Images on every page (was: zero)
- 15 custom on-brand SVG illustrations created in `site/public/images/` with
  descriptive filenames: hero house cross-section, one per service (5), legal
  package diagram, GTA service-area map, family crew, office, and 8 blog topic
  illustrations.
- Every page now carries relevant imagery: split hero layouts (text left /
  image right), image-topped service cards, image galleries, blog cards and
  post headers. Text-to-image ratio is balanced per section — no walls of
  text, no image-only sections.
- SVG chosen deliberately: lightweight (1–3 KB each, helps LCP), on-brand
  (black/gold), no copyright risk. Replace with real job photos as they become
  available (see QA report checklist).

### 3. Language — English only
- Removed all Punjabi/Hindi script (topbar, footer) and Hindi mentions in copy,
  schema and llm.txt. "Punjabi-speaking family team" remains as an English
  trust phrase (it is a master-prompt differentiator and the Phase 1 community
  keyword target).

### 4. Theme
- Full light-theme rewrite of globals.css (white/paper backgrounds, charcoal
  ink, gold accents, dark footer) — closer to Bano's clean professional look
  while keeping the business card's black/gold brand.

## Verification (production build, 2026-12-05)
- Build: success, 103 kB first-load JS.
- Per-page audit (curl): home 8 images/1 form; service pages 4 images/1 form;
  locations 4 images/1 form; bundle 1 image/1 form; contact 1 image/1 form;
  blog/about images present; projects 24 images. Zero non-English script
  strings. Form POST re-tested OK.
