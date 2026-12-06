import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { verifyToken, savePage } from "@/lib/content.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!(await verifyToken(cookies().get("sbc_admin")?.value))) {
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

  await savePage(slug, {
    title: String(fd.get("title") || ""),
    meta: String(fd.get("meta") || ""),
    h1: String(fd.get("h1") || ""),
    intro: String(fd.get("intro") || ""),
    body: String(fd.get("body") || ""),
    faqs,
  });

  // Re-render the affected public routes
  const path = slug === "home" ? "/" : `/${slug}`;
  revalidatePath(path, "layout");
  return Response.redirect(new URL(`/admin/pages/${encodeURIComponent(slug)}`, request.url), 303);
}
