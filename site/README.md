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

## Database — Supabase (production) / SQLite (local fallback)

The site runs on **Supabase Postgres** when these env vars are set (in `.env.local` locally, or your host's env settings in production):

| Var | Purpose |
|---|---|
| `SUPABASE_URL` | Project URL (https://uyhygaabnxdmwxanstcx.supabase.co) |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key — **server-side only, never expose** |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key (reserved, not currently used client-side) |

- Tables: `settings, pages, services, locations, leads, admins` — created once by `scripts/setup-supabase.mjs`.
- Content **auto-seeds** into Supabase on first run (all pages, services, locations, blog posts, admin user).
- Without env vars, the site falls back to local SQLite (`data/content.db`) — same content, zero config.
- Lead photo uploads are stored on the server filesystem at `data/uploads/<leadId>/` in both modes (serve from a persistent disk).

## Environment variables

| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_BASE_URL` | Production domain — canonicals, sitemap, schema (default http://localhost:3000) |
| `NEXT_PUBLIC_GA4_ID` | GA4 measurement ID — loads only after cookie consent |
| `SMTP_USER` / `SMTP_PASS` | Lead notification emails. For Gmail: SMTP_USER = your Gmail, SMTP_PASS = a [Google App Password](https://myaccount.google.com/apppasswords) (not your login password). Recipients are editable in Admin → Settings (`notify_emails`). |
| `SMTP_HOST` / `SMTP_PORT` | Optional — defaults to smtp.gmail.com:465 |
| `ADMIN_SECRET` | Optional HMAC secret for admin sessions |

### Vercel deployment checklist
Set in Vercel → Project → Settings → Environment Variables:
`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_BASE_URL`, `NEXT_PUBLIC_GA4_ID`, `SMTP_USER`, `SMTP_PASS`, `ADMIN_SECRET`.
Note: lead photo uploads use the server filesystem — on Vercel (serverless) they don't persist between invocations; for full photo persistence deploy on a persistent-disk host, or ask for the Supabase Storage upgrade.

## Data

- `data/content.db` — all content, settings, leads (created + seeded on first run).
- `data/uploads/<leadId>/` — photos submitted with detailed quote forms (admin-only access).

## Seed content

`lib/seed/` holds the launch copy (5 services, 8 locations, 8 blog posts, static pages). Editing in Admin writes to the DB and overrides seeds — the DB always wins after first edit.

## Note

`sitemap.xml` / `robots.txt` / `llm.txt` are route handlers (not Next metadata files) because the project path contains an apostrophe, which breaks Next's metadata-route loader. Functionally identical output.
