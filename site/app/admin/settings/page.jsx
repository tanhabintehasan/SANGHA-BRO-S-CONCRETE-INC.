import { allSettingsAdmin } from "@/lib/content.js";
import { requireAdmin, AdminNav } from "@/lib/admin.js";

export const dynamic = "force-dynamic";

const FIELDS = [
  ["business_name", "Business name (NAP)"],
  ["logo_text", "Logo text"],
  ["founder_name", "Founder name (E-E-A-T — shown on About + schema)"],
  ["founding_year", "Founding year (e.g. 2019)"],
  ["notify_emails", "Lead notification emails (comma-separated)"],
  ["phone", "Phone (display, e.g. 226-883-2185)"],
  ["whatsapp", "WhatsApp number (international, digits only, e.g. 12268832185)"],
  ["email", "Email"],
  ["street", "Street address"],
  ["city", "City"],
  ["province", "Province"],
  ["postal", "Postal code"],
  ["hours", "Hours"],
  ["gbp_link", "Google Business Profile link"],
  ["facebook", "Facebook URL"],
  ["instagram", "Instagram URL"],
];

export default async function AdminSettings({ searchParams }) {
  await requireAdmin();
  const s = await allSettingsAdmin();
  return (
    <>
      <h1 style={{ fontSize: "1.6rem" }}>Global Settings</h1>
      <AdminNav active="Global Settings" />
      <p style={{ color: "var(--muted)" }}>
        Phone and WhatsApp changes update every tel: and wa.me link site-wide on save.
      </p>
      {searchParams?.saved && <p className="form-ok">Saved — site updated.</p>}
      <form method="POST" action="/api/admin/settings-save">
        <div className="form-grid">
          {FIELDS.map(([key, label]) => (
            <div key={key}>
              <label className="f">{label}</label>
              <input name={key} type="text" defaultValue={s[key] || ""} />
            </div>
          ))}
        </div>
        <div className="form-nav">
          <button className="btn btn-gold" type="submit">Save Settings</button>
        </div>
      </form>

      <h2>Change admin password</h2>
      <form method="POST" action="/api/admin/password" style={{ maxWidth: 420 }}>
        <div style={{ marginBottom: 14 }}>
          <label className="f">New password</label>
          <input name="password" type="password" required minLength={8} />
        </div>
        <button className="btn btn-outline" type="submit">Update Password</button>
      </form>
    </>
  );
}
