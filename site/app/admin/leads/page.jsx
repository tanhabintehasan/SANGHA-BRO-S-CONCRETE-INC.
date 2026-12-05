import { getDb } from "@/lib/db.js";
import { requireAdmin, AdminNav } from "@/lib/admin.js";

export const dynamic = "force-dynamic";

const STATUSES = ["New", "Contacted", "Quoted", "Won", "Lost"];

export default function LeadsInbox({ searchParams }) {
  requireAdmin();
  const db = getDb();
  const filterService = searchParams?.service || "";
  const filterType = searchParams?.type || "";

  let sql = "SELECT * FROM leads WHERE 1=1";
  const args = [];
  if (filterService) { sql += " AND service = ?"; args.push(filterService); }
  if (filterType) { sql += " AND type = ?"; args.push(filterType); }
  sql += " ORDER BY id DESC";
  const leads = db.prepare(sql).all(...args);
  const serviceNames = db.prepare("SELECT DISTINCT service FROM leads WHERE service != ''").all().map((r) => r.service);

  return (
    <>
      <h1 style={{ fontSize: "1.6rem" }}>Leads Inbox</h1>
      <AdminNav active="Leads Inbox" />

      <form method="GET" style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <select name="service" defaultValue={filterService}>
          <option value="">All services</option>
          {serviceNames.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select name="type" defaultValue={filterType} style={{ maxWidth: 200 }}>
          <option value="">All types</option>
          <option value="master">Master form</option>
          <option value="detailed">Detailed form</option>
        </select>
        <button className="btn btn-outline" type="submit" style={{ minHeight: 44 }}>Filter</button>
      </form>

      {leads.length === 0 && <p style={{ color: "var(--muted)" }}>No leads yet.</p>}

      {leads.map((lead) => {
        const details = JSON.parse(lead.details || "{}");
        const photos = JSON.parse(lead.photos || "[]");
        return (
          <div className="card" key={lead.id} style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <strong style={{ fontSize: "1.05rem" }}>{lead.name}</strong>
              <span className={`badge ${lead.status}`}>{lead.status}</span>
              <span className="badge" style={{ background: "var(--charcoal)", color: "var(--muted)" }}>{lead.type}</span>
              {lead.service && <span className="badge" style={{ background: "var(--charcoal)", color: "var(--gold-bright)" }}>{lead.service}</span>}
              <span style={{ marginLeft: "auto", color: "var(--muted)", fontSize: "0.82rem" }}>{lead.created_at}</span>
            </div>
            <p style={{ margin: "8px 0 0" }}>
              <a href={`tel:${lead.phone}`}>{lead.phone}</a>
              {lead.email && <> · <a href={`mailto:${lead.email}`}>{lead.email}</a></>}
            </p>
            {lead.address && <p style={{ margin: "4px 0 0", color: "var(--muted)" }}>📍 {lead.address}</p>}
            {lead.message && <p style={{ margin: "8px 0 0" }}>{lead.message}</p>}
            {Object.keys(details).filter((k) => k !== "consent" && k !== "source").length > 0 && (
              <ul style={{ margin: "8px 0 0 18px", color: "var(--muted)", fontSize: "0.9rem" }}>
                {Object.entries(details)
                  .filter(([k]) => k !== "consent" && k !== "source")
                  .map(([k, v]) => <li key={k}><strong>{k}:</strong> {String(v)}</li>)}
              </ul>
            )}
            {photos.length > 0 && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                {photos.map((p, i) => (
                  <a key={i} href={`${p}?download=1`} className="btn btn-outline" style={{ minHeight: 40, padding: "6px 14px", fontSize: "0.85rem" }}>
                    ⬇ Photo {i + 1}
                  </a>
                ))}
              </div>
            )}
            <form method="POST" action={`/api/admin/lead-status`} style={{ display: "flex", gap: 8, marginTop: 12, alignItems: "center" }}>
              <input type="hidden" name="id" value={lead.id} />
              <label className="f" style={{ margin: 0 }}>Status:</label>
              <select name="status" defaultValue={lead.status} style={{ maxWidth: 180, minHeight: 40 }}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <button className="btn btn-gold" type="submit" style={{ minHeight: 40, padding: "6px 16px" }}>Save</button>
            </form>
          </div>
        );
      })}
    </>
  );
}
