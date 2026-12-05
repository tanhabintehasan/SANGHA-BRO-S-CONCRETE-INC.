import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getDb, verifyToken } from "@/lib/db.js";

export const dynamic = "force-dynamic";

export async function GET(request) {
  if (!verifyToken(cookies().get("sbc_admin")?.value)) {
    return new Response("Unauthorized", { status: 401 });
  }
  const url = new URL(request.url);
  const table = url.searchParams.get("kind") === "location" ? "locations" : "services";
  const slug = url.searchParams.get("slug");
  getDb().prepare(`UPDATE ${table} SET active = 1 - active WHERE slug = ?`).run(slug);
  revalidatePath("/", "layout");
  return Response.redirect(new URL(url.searchParams.get("back") || "/admin/content", request.url), 303);
}
