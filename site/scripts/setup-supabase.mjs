// One-time Supabase setup: creates tables and writes site/.env.local.
// Run from site/: node scripts/setup-supabase.mjs  (token via env SUPA_TOKEN)
import fs from "node:fs";
import path from "node:path";

const TOKEN = process.env.SUPA_TOKEN;
const REF = "uyhygaabnxdmwxanstcx";
if (!TOKEN) { console.error("SUPA_TOKEN env var required"); process.exit(1); }

const SQL = `
CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value text);
CREATE TABLE IF NOT EXISTS pages (slug text PRIMARY KEY, title text, meta text, h1 text, intro text, body text, faqs jsonb DEFAULT '[]');
CREATE TABLE IF NOT EXISTS services (slug text PRIMARY KEY, name text, sort int DEFAULT 0, active boolean DEFAULT true, data jsonb DEFAULT '{}');
CREATE TABLE IF NOT EXISTS locations (slug text PRIMARY KEY, name text, sort int DEFAULT 0, active boolean DEFAULT true, data jsonb DEFAULT '{}');
CREATE TABLE IF NOT EXISTS leads (id bigserial PRIMARY KEY, type text, service text, name text, phone text, email text, message text, address text, details jsonb DEFAULT '{}', photos jsonb DEFAULT '[]', status text DEFAULT 'New', created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS admins (id bigserial PRIMARY KEY, username text UNIQUE, passhash text, salt text);
`;

const res = await fetch(`https://api.supabase.com/v1/projects/${REF}/database/query`, {
  method: "POST",
  headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query: SQL }),
});
const body = await res.text();
if (!res.ok) { console.error("SQL failed:", res.status, body); process.exit(1); }
console.log("Tables created.");

const keysRes = await fetch(`https://api.supabase.com/v1/projects/${REF}/api-keys`, {
  headers: { Authorization: `Bearer ${TOKEN}` },
});
const keys = await keysRes.json();
const serviceKey = keys.find((k) => k.name === "service_role")?.api_key;
const anonKey = keys.find((k) => k.name === "anon")?.api_key;
if (!serviceKey) { console.error("No service_role key found"); process.exit(1); }

const env = [
  `SUPABASE_URL=https://${REF}.supabase.co`,
  `SUPABASE_SERVICE_ROLE_KEY=${serviceKey}`,
  `NEXT_PUBLIC_SUPABASE_ANON_KEY=${anonKey}`,
  ``,
].join("\n");
fs.writeFileSync(path.join(process.cwd(), ".env.local"), env);
console.log(".env.local written (SUPABASE_URL + service role key + anon key).");
