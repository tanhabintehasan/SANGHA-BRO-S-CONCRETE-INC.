import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { setSetting, verifyToken } from "@/lib/content.js";

export const dynamic = "force-dynamic";

const KEYS = [
  "schema_business_type", "schema_description", "schema_price_range",
  "schema_lat", "schema_lng", "schema_founding_date", "schema_gbp_sameas",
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
  return Response.redirect(new URL("/admin/schema?saved=1", request.url), 303);
}
