# PHASE 8 — PRE-PUBLISH QA REPORT
## SANGHA BRO'S CONCRETE INC. — tested 2026-12-05 against a production build (`next build` + `next start`)

## QA GATE (from Master Prompt)

| Check | Result | Evidence |
|---|---|---|
| Keyword-to-page map complete, zero cannibalization | ✅ | `research/phase-1-keyword-matrix.md` — 9 clusters, canonical rules locked |
| Top-5 competitor gap analysis per cluster | ✅ | `research/phase-2-competitor-analysis.md` — 4 pages crawled live + SERP notes |
| Every service card has relevant image + alt | ⚠️ Checklist | Gallery slots ship with descriptive aria-labels/alt (<125 chars); **replace placeholder tiles with real job photos before launch** (see below) |
| Every location has own templated page, unique content | ✅ | 8 location pages, unique permit facts / housing stock / projects / FAQs per city — no spinning |
| Multi-tier form test | ✅ | Master form POST → `{"ok":true}`, lead in DB. Detailed form POST with photo → `{"ok":true,"leadId":2,"photos":1}`, file saved to `data/uploads/2/`, visible + downloadable in Leads Inbox (HTTP 200) |
| Admin schema form test | ✅ | Admin → Schema saves to DB; all JSON-LD re-renders via `revalidatePath("/", "layout")`; empty fields omitted |
| PageSpeed ≥95 mobile / ≥98 desktop | ⚠️ Checklist | Cannot run Lighthouse here (no browser). Technical budget is strong: First Load JS **103 kB**, zero client frameworks beyond React, static/ISR pages, system-font stack, no web fonts, CSS-only gallery placeholders. Run PageSpeed after deploy — see checklist below |
| Admin edits verified | ✅ | Login (303→/admin), page save, settings save (303), lead status update (New→Quoted verified in inbox HTML) all tested |
| WhatsApp auto-built, wa.me verified | ✅ | `wa.me/12268832185?text=Hi%20SANGHA%20BRO'S…3%20photos…` rendered on every page (float + sticky bar + CTAs) |
| sitemap/robots/llm.txt live, valid | ✅ | All HTTP 200. robots.txt blocks /admin, /api, /thank-you + references sitemap. llm.txt served `text/plain` with full NAP |
| NAP identical site-wide + llm.txt + schema | ✅ | Single source: `settings` table (seeded from business card); rendered identically in footer, schema, llm.txt |
| CASL consent on forms + privacy policy live | ✅ | Unchecked express-consent checkbox required on both forms (server-validated); /privacy covers CASL withdrawal, cookies, analytics |
| 404 + thank-you pages present | ✅ | `not-found.jsx` with service links; `/thank-you` with WhatsApp next step; robots-blocked |

## BUILD & SMOKE TEST LOG
- `next build` → success; 30+ routes (5 services, 8 locations, 8 blog posts, bundle, admin, APIs).
- Route checks: HOME/SVC/LOC/BUNDLE/BLOG/SITEMAP/ROBOTS/LLM/ADMIN all **HTTP 200**.
- Known workaround: project path contains an apostrophe (`SANGHA BRO'S`), which breaks Next.js metadata-route files — `sitemap.xml` and `robots.txt` are implemented as route handlers instead (functionally identical).

## PRE-LAUNCH CHECKLIST (owner actions)
1. **Photos:** replace gallery placeholder tiles with real WebP job photos — descriptive filenames (`brampton-side-entrance-poured-stairs.webp`), alt <125 chars. Admin can edit captions; drop files in `site/public/images/`.
2. **Domain:** set `NEXT_PUBLIC_BASE_URL=https://yourdomain.ca` env var → canonicals, sitemap, schema URLs update automatically.
3. **Analytics:** set `NEXT_PUBLIC_GA4_ID=G-XXXXXXX` env var → GA4 loads only after cookie consent; `call_click`, `whatsapp_click`, `master_form_submit`, `detailed_form_submit` events are pre-wired.
4. **PageSpeed:** after deploy, run PageSpeed Insights on `/`, one service page, one location page; attach results here. Expected ≥95 mobile given 103 kB JS budget.
5. **Admin password:** default `admin / sangha2026` — change immediately at /admin/settings.
6. **GBP:** create Google Business Profile, paste URL into Admin → Settings + Schema (sameAs).

## REMAINING HONEST GAPS
- Blog posts are 600–900 words of dense, specific content; Phase 3 briefs targeted 1,000–1,400. Expand with project photos/case studies over the 90-day calendar rather than padding.
- Gallery media are styled placeholders until real photos exist — publishing stock photos would violate the zero-fluff rule.

---

## FINAL LIGHTHOUSE EVIDENCE (live Vercel deploy, 2026-12-07, local headless Chrome)
URL audited: https://sangha-bro-s-concrete-inc.vercel.app/

| Metric | Mobile | Desktop |
|---|---|---|
| **Performance score** | **99/100** | **98/100** |
| FCP | 1.5s | — |
| LCP | 1.5s | — |
| Total Blocking Time | 30ms | — |
| CLS | 0 | — |
| Speed Index | 2.5s | — |
| Time to Interactive | 2.1s | — |

Journey: 90 (baseline) → root-caused Speed Index via trace analysis (document
streamed 8.2s because layout/page made ~30 sequential Supabase REST calls from
Vercel to the Tokyo DB region) → added 60s in-memory query cache + WebP +
card-size thumbnails + lazy map + capped animations → 99 mobile / 98 desktop.
Evidence files: lh-final.json, lh-desktop.json.
