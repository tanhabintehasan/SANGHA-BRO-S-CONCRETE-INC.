import { leadStats, tableCounts } from "@/lib/content.js";
import { requireAdmin, AdminNav } from "@/lib/admin.js";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  await requireAdmin();
  const { total, fresh, master, detailed } = await leadStats();
  const { pages, services, locations } = await tableCounts();

  return (
    <>
      <h1 style={{ fontSize: "1.6rem" }}>Admin Dashboard</h1>
      <AdminNav active="Dashboard" />
      <div className="grid cols-3">
        <div className="card"><h3>{total} leads</h3><p style={{ color: "var(--muted)", margin: 0 }}>{fresh} new · {master} master · {detailed} detailed</p><a className="card-link" href="/admin/leads">Open inbox →</a></div>
        <div className="card"><h3>{pages} pages</h3><p style={{ color: "var(--muted)", margin: 0 }}>Titles, meta, H1s, FAQs editable</p><a className="card-link" href="/admin/pages">Edit pages →</a></div>
        <div className="card"><h3>{services} services · {locations} areas</h3><p style={{ color: "var(--muted)", margin: 0 }}>Add, edit, reorder, deactivate</p><a className="card-link" href="/admin/content">Manage content →</a></div>
        <div className="card"><h3>Global settings</h3><p style={{ color: "var(--muted)", margin: 0 }}>NAP, phone, WhatsApp, hours, socials</p><a className="card-link" href="/admin/settings">Edit settings →</a></div>
        <div className="card"><h3>Schema markup</h3><p style={{ color: "var(--muted)", margin: 0 }}>All JSON-LD data in one form</p><a className="card-link" href="/admin/schema">Edit schema →</a></div>
        <div className="card"><h3>Technical files</h3><p style={{ color: "var(--muted)", margin: 0 }}>Auto-generated, always current</p>
          <p style={{ margin: 0 }}>
            <a href="/sitemap.xml" target="_blank">sitemap.xml</a> ·{" "}
            <a href="/robots.txt" target="_blank">robots.txt</a> ·{" "}
            <a href="/llm.txt" target="_blank">llm.txt</a>
          </p>
        </div>
      </div>
    </>
  );
}
