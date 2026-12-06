import { cookies } from "next/headers";
import { verifyAdmin, signToken } from "@/lib/content.js";
import { seedIfEmpty } from "@/lib/seed/index.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  await seedIfEmpty();
  const fd = await request.formData();
  const username = String(fd.get("username") || "");
  const password = String(fd.get("password") || "");

  if (await verifyAdmin(username, password)) {
    cookies().set("sbc_admin", await signToken(username), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return Response.redirect(new URL("/admin", request.url), 303);
  }
  return Response.redirect(new URL("/admin/login?error=1", request.url), 303);
}
