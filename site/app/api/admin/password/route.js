import { cookies } from "next/headers";
import crypto from "node:crypto";
import { getDb, verifyToken } from "@/lib/db.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!verifyToken(cookies().get("sbc_admin")?.value)) {
    return new Response("Unauthorized", { status: 401 });
  }
  const fd = await request.formData();
  const password = String(fd.get("password") || "");
  if (password.length >= 8) {
    const salt = crypto.randomBytes(16).toString("hex");
    const passhash = crypto.scryptSync(password, salt, 64).toString("hex");
    getDb().prepare("UPDATE admins SET passhash = ?, salt = ? WHERE id = 1").run(passhash, salt);
  }
  return Response.redirect(new URL("/admin/settings?saved=1", request.url), 303);
}
