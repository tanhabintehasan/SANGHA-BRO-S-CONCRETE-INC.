import { allSettingsAdmin } from "@/lib/content.js";
import { requireAdmin, AdminNav } from "@/lib/admin.js";

export const dynamic = "force-dynamic";

const FIELDS = [
  ["schema_business_type", "Business type (@type)", "GeneralContractor"],
  ["schema_description", "Business description", ""],
  ["schema_price_range", "Price range (e.g. $$)", "$$"],
  ["schema_lat", "Latitude", "43.7315"],
  ["schema_lng", "Longitude", "-79.7624"],
  ["schema_founding_date", "Founding date (YYYY-MM-DD, optional)", ""],
  ["schema_gbp_sameas", "Google Business Profile URL (sameAs)", ""],
];

export default async function AdminSchema({ searchParams }) {
  await requireAdmin();
  const s = await allSettingsAdmin();
  return (
    <>
      <h1 style={{ fontSize: "1.6rem" }}>Schema Markup (JSON-LD)</h1>
      <AdminNav active="Schema Markup" />
      <p style={{ color: "var(--muted)" }}>
        One form feeds every JSON-LD block site-wide (Organization, LocalBusiness,
        Service). Empty fields are omitted from the markup. Saving re-renders all schema.
      </p>
      {searchParams?.saved && <p className="form-ok">Saved — all JSON-LD updated.</p>}
      <form method="POST" action="/api/admin/schema-save">
        <div className="form-grid">
          {FIELDS.map(([key, label, ph]) => (
            <div key={key}>
              <label className="f">{label}</label>
              <input name={key} type="text" placeholder={ph} defaultValue={s[key] || ""} />
            </div>
          ))}
        </div>
        <div className="form-nav">
          <button className="btn btn-gold" type="submit">Save Schema</button>
        </div>
      </form>
    </>
  );
}
