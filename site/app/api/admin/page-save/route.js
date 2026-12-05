import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getDb, verifyToken } from "@/lib/db.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!verifyToken(cookies().get("sbc_admin")?.value)) {
    return new Response("Unauthorized", { status: 401 });
  }
  const fd = await request.formData();
  const slug = String(fd.get("slug") || "");
  const faqsRaw = String(fd.get("faqs") || "");
  const faqs = faqsRaw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [q, ...rest] = line.split("|");
      return { q: (q || "").trim(), a: rest.join("|").trim() };
    })
    .filter((f) => f.q && f.a);

  getDb()
    .prepare("UPDATE pages SET title = ?, meta = ?, h1 = ?, intro = ?, body = ?, faqs = ? WHERE slug = ?")
    .run(
      String(fd.get("title") || ""),
      String(fd.get("meta") || ""),
      String(fd.get("h1") || ""),
      String(fd.get("intro") || ""),
      String(fd.get("body") || ""),
      JSON.stringify(faqs),
      slug
    );

  // Re-render the affected public routes
  const path = slug === "home" ? "/" : `/${slug}`;
  revalidatePath(path, "layout");
  return Response.redirect(new URL(`/admin/pages/${encodeURIComponent(slug)}`, request.url), 303);
}
