import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { setSetting, verifyToken } from "@/lib/content.js";

export const dynamic = "force-dynamic";

const KEYS = [
  "business_name", "logo_text", "founder_name", "founding_year", "notify_emails",
  "phone", "whatsapp", "email",
  "street", "city", "province", "postal", "hours",
  "gbp_link", "facebook", "instagram",
];

export async function POST(request) {
  if (!(await verifyToken(cookies().get("sbc_admin")?.value))) {
    return new Response("Unauthorized", { status: 401 });
  }
  const fd = await request.formData();
  for (const k of KEYS) {
    if (fd.has(k)) await setSetting(k, String(fd.get(k) || ""));
  }
  revalidatePath("/", "layout");
  return Response.redirect(new URL("/admin/settings?saved=1", request.url), 303);
}
