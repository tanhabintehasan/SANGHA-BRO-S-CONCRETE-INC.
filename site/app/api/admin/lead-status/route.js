import { cookies } from "next/headers";
import { getDb, verifyToken } from "@/lib/db.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!verifyToken(cookies().get("sbc_admin")?.value)) {
    return new Response("Unauthorized", { status: 401 });
  }
  const fd = await request.formData();
  const id = Number(fd.get("id"));
  const status = String(fd.get("status") || "New");
  if (["New", "Contacted", "Quoted", "Won", "Lost"].includes(status)) {
    getDb().prepare("UPDATE leads SET status = ? WHERE id = ?").run(status, id);
  }
  return Response.redirect(new URL("/admin/leads", request.url), 303);
}
