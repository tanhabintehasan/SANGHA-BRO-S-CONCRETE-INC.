import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getDb, verifyToken } from "@/lib/db.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!verifyToken(cookies().get("sbc_admin")?.value)) {
    return new Response("Unauthorized", { status: 401 });
  }
  const fd = await request.formData();
  const kind = String(fd.get("kind") || "service");
  const table = kind === "location" ? "locations" : "services";
  const original = String(fd.get("original_slug") || "");
  const slug = String(fd.get("slug") || "").toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const name = String(fd.get("name") || "");
  const sort = Number(fd.get("sort") || 99);
  const short = String(fd.get("short") || "");

  let data = {};
  try {
    data = JSON.parse(String(fd.get("data") || "{}"));
  } catch {
    return Response.redirect(new URL("/admin/content?error=json", request.url), 303);
  }
  if (short) data.short = short;

  const db = getDb();
  if (original) {
    db.prepare(`UPDATE ${table} SET slug = ?, name = ?, sort = ?, data = ? WHERE slug = ?`)
      .run(slug, name, sort, JSON.stringify(data), original);
  } else {
    db.prepare(`INSERT OR REPLACE INTO ${table} (slug, name, sort, active, data) VALUES (?, ?, ?, 1, ?)`)
      .run(slug, name, sort, JSON.stringify(data));
  }

  revalidatePath("/", "layout");
  return Response.redirect(new URL("/admin/content", request.url), 303);
}
