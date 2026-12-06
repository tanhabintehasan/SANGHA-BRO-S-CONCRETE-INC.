import { cookies } from "next/headers";
import { verifyToken, setLeadStatus } from "@/lib/content.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!(await verifyToken(cookies().get("sbc_admin")?.value))) {
    return new Response("Unauthorized", { status: 401 });
  }
  const fd = await request.formData();
  const id = Number(fd.get("id"));
  const status = String(fd.get("status") || "New");
  if (["New", "Contacted", "Quoted", "Won", "Lost"].includes(status)) {
    await setLeadStatus(id, status);
  }
  return Response.redirect(new URL("/admin/leads", request.url), 303);
}
