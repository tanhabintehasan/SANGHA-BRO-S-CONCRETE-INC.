import Link from "next/link";
import { getDb } from "@/lib/db.js";
import { requireAdmin, AdminNav } from "@/lib/admin.js";

export const dynamic = "force-dynamic";

export default function AdminPages() {
  requireAdmin();
  const pages = getDb().prepare("SELECT slug, title, h1 FROM pages ORDER BY slug").all();
  return (
    <>
      <h1 style={{ fontSize: "1.6rem" }}>Pages</h1>
      <AdminNav active="Pages" />
      <p style={{ color: "var(--muted)" }}>
        Edit title, meta description, H1, intro/body and FAQs for every page.
        Service and location page body sections are managed under{" "}
        <Link href="/admin/content">Services & Locations</Link>.
      </p>
      <table>
        <thead><tr><th>Page</th><th>Title tag</th><th></th></tr></thead>
        <tbody>
          {pages.map((p) => (
            <tr key={p.slug}>
              <td><strong>/{p.slug === "home" ? "" : p.slug}</strong></td>
              <td style={{ color: "var(--muted)" }}>{p.title}</td>
              <td><Link href={`/admin/pages/${encodeURIComponent(p.slug)}`}>Edit →</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
