import { getDb } from "@/lib/db.js";
import { listServices, listLocations } from "@/lib/content.js";
import { requireAdmin, AdminNav } from "@/lib/admin.js";

export const dynamic = "force-dynamic";

export default function AdminContent({ searchParams }) {
  requireAdmin();
  const services = listServices(false);
  const locations = listLocations(false);
  const edit = searchParams?.edit || "";

  return (
    <>
      <h1 style={{ fontSize: "1.6rem" }}>Services & Locations</h1>
      <AdminNav active="Services & Locations" />
      <p style={{ color: "var(--muted)" }}>
        Add, edit, reorder or deactivate entries. Saving regenerates the public
        pages and sitemap automatically.
      </p>

      <h2>Services</h2>
      <table>
        <thead><tr><th>Order</th><th>Name</th><th>Slug</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.slug}>
              <td>{s.sort}</td>
              <td><strong>{s.name}</strong></td>
              <td style={{ color: "var(--muted)" }}>/services/{s.slug}</td>
              <td>{s.active ? "Active" : "Hidden"}</td>
              <td>
                <a href={`/admin/content?edit=service:${s.slug}`}>Edit</a> ·{" "}
                <a href={`/api/admin/content-toggle?kind=service&slug=${s.slug}&back=/admin/content`}>
                  {s.active ? "Deactivate" : "Activate"}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Locations</h2>
      <table>
        <thead><tr><th>Order</th><th>Name</th><th>Slug</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {locations.map((l) => (
            <tr key={l.slug}>
              <td>{l.sort}</td>
              <td><strong>{l.name}</strong></td>
              <td style={{ color: "var(--muted)" }}>/locations/{l.slug}</td>
              <td>{l.active ? "Active" : "Hidden"}</td>
              <td>
                <a href={`/admin/content?edit=location:${l.slug}`}>Edit</a> ·{" "}
                <a href={`/api/admin/content-toggle?kind=location&slug=${l.slug}&back=/admin/content`}>
                  {l.active ? "Deactivate" : "Activate"}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>{edit ? "Edit entry" : "Add new entry"}</h2>
      <ContentEditor edit={edit} services={services} locations={locations} />
    </>
  );
}

function ContentEditor({ edit, services, locations }) {
  const [kind, slug] = edit.includes(":") ? edit.split(":") : ["service", ""];
  const record =
    kind === "service"
      ? services.find((s) => s.slug === slug)
      : locations.find((l) => l.slug === slug);
  const data = record?.data || {};

  return (
    <form method="POST" action="/api/admin/content-save" style={{ maxWidth: 860 }}>
      <input type="hidden" name="original_slug" value={slug || ""} />
      <div className="form-grid">
        <div>
          <label className="f">Type</label>
          <select name="kind" defaultValue={kind} disabled={!!edit}>
            <option value="service">Service</option>
            <option value="location">Location</option>
          </select>
          {!!edit && <input type="hidden" name="kind" value={kind} />}
        </div>
        <div>
          <label className="f">Sort order</label>
          <input name="sort" type="text" defaultValue={record?.sort ?? 99} />
        </div>
        <div>
          <label className="f">Name (e.g. Side Entrance / Oakville)</label>
          <input name="name" type="text" required defaultValue={record?.name || ""} />
        </div>
        <div>
          <label className="f">Slug (lowercase, hyphens)</label>
          <input name="slug" type="text" required pattern="[a-z0-9-]+" defaultValue={record?.slug || ""} />
        </div>
        <div className="full">
          <label className="f">Short description (cards, nav, llm.txt)</label>
          <textarea name="short" defaultValue={data.short || ""} />
        </div>
        <div className="full">
          <label className="f">Page data (JSON — metaTitle, metaDesc, h1, intro, sections, faqs, etc.)</label>
          <textarea
            name="data"
            style={{ minHeight: 260, fontFamily: "monospace", fontSize: "0.82rem" }}
            defaultValue={record ? JSON.stringify(data, null, 2) : '{\n  "metaTitle": "",\n  "metaDesc": "",\n  "h1": "",\n  "intro": "",\n  "faqs": []\n}'}
          />
        </div>
      </div>
      <div className="form-nav">
        <button className="btn btn-gold" type="submit">{edit ? "Save Entry" : "Add Entry"}</button>
        {edit && <a className="btn btn-outline" href="/admin/content">Cancel</a>}
      </div>
      {edit && (
        <p style={{ marginTop: 12 }}>
          <a
            href={`/api/admin/content-delete?kind=${kind}&slug=${slug}&back=/admin/content`}
            style={{ color: "#ff7a7a" }}
          >
            Delete this entry permanently
          </a>
        </p>
      )}
    </form>
  );
}
