import { cookies } from "next/headers";
import { verifyToken, updateAdminPassword } from "@/lib/content.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!(await verifyToken(cookies().get("sbc_admin")?.value))) {
    return new Response("Unauthorized", { status: 401 });
  }
  const fd = await request.formData();
  const password = String(fd.get("password") || "");
  if (password.length >= 8) {
    await updateAdminPassword(password);
  }
  return Response.redirect(new URL("/admin/settings?saved=1", request.url), 303);
}
