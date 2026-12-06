import { notFound } from "next/navigation";
import { getPage } from "@/lib/content.js";
import { requireAdmin, AdminNav } from "@/lib/admin.js";

export const dynamic = "force-dynamic";

export default async function EditPage({ params }) {
  await requireAdmin();
  const slug = decodeURIComponent(params.slug);
  const p = await getPage(slug);
  if (!p) notFound();

  return (
    <>
      <h1 style={{ fontSize: "1.6rem" }}>Edit: /{slug === "home" ? "" : slug}</h1>
      <AdminNav active="Pages" />
      <form method="POST" action="/api/admin/page-save">
        <input type="hidden" name="slug" value={slug} />
        <div style={{ marginBottom: 14 }}>
          <label className="f">Title tag (50–60 chars)</label>
          <input name="title" type="text" defaultValue={p.title} maxLength={70} />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="f">Meta description (150–160 chars)</label>
          <textarea name="meta" maxLength={170} defaultValue={p.meta} />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="f">H1</label>
          <input name="h1" type="text" defaultValue={p.h1} />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="f">Intro / excerpt paragraph</label>
          <textarea name="intro" defaultValue={p.intro} style={{ minHeight: 120 }} />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="f">Body (HTML — used on About, Privacy, Blog posts)</label>
          <textarea name="body" defaultValue={p.body} style={{ minHeight: 220, fontFamily: "monospace", fontSize: "0.85rem" }} />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="f">FAQs — one per line, format: Question | Answer</label>
          <textarea
            name="faqs"
            style={{ minHeight: 160, fontFamily: "monospace", fontSize: "0.85rem" }}
            defaultValue={(p.faqs || []).map((f) => `${f.q} | ${f.a}`).join("\n")}
          />
        </div>
        <button className="btn btn-gold" type="submit">Save Page</button>
      </form>
    </>
  );
}
