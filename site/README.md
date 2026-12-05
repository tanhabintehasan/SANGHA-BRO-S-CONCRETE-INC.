# SANGHA BRO'S CONCRETE INC. — Website

Next.js 15 (App Router, SSR + ISR) · SQLite via `node:sqlite` (no native deps) · zero paid services.

## Run

```bash
npm install
npm run build
npm run start        # http://localhost:3000
```

Development: `npm run dev`

## Admin

- URL: `/admin` · default login `admin` / `sangha2026` — **change it immediately** (Admin → Global Settings).
- Leads Inbox: `/admin/leads` — filter by service/type, download photos, set status (New → Contacted → Quoted → Won → Lost).
- Pages: `/admin/pages` — title, meta, H1, intro/body, FAQs for every page.
- Services & Locations: `/admin/content` — add/edit/reorder/deactivate; sitemap + pages regenerate automatically (ISR, 60s).
- Global Settings: NAP, phone, WhatsApp — updates every `tel:`/`wa.me` link site-wide.
- Schema: `/admin/schema` — one form feeds all JSON-LD; empty fields omitted.

## Environment variables

| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_BASE_URL` | Production domain — canonicals, sitemap, schema (default http://localhost:3000) |
| `NEXT_PUBLIC_GA4_ID` | GA4 measurement ID — loads only after cookie consent |
| `ADMIN_SECRET` | Optional HMAC secret for admin sessions |

## Data

- `data/content.db` — all content, settings, leads (created + seeded on first run).
- `data/uploads/<leadId>/` — photos submitted with detailed quote forms (admin-only access).

## Seed content

`lib/seed/` holds the launch copy (5 services, 8 locations, 8 blog posts, static pages). Editing in Admin writes to the DB and overrides seeds — the DB always wins after first edit.

## Note

`sitemap.xml` / `robots.txt` / `llm.txt` are route handlers (not Next metadata files) because the project path contains an apostrophe, which breaks Next's metadata-route loader. Functionally identical output.
