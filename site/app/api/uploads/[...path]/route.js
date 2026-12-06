import path from "node:path";
import fs from "node:fs";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/content.js";

export const dynamic = "force-dynamic";

const UPLOAD_ROOT = path.join(process.cwd(), "data", "uploads");
const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };

// Lead photos are private — admin session required.
export async function GET(request, { params }) {
  const token = cookies().get("sbc_admin")?.value;
  if (!(await verifyToken(token))) {
    return new Response("Unauthorized", { status: 401 });
  }
  const parts = params.path || [];
  const safe = parts.map((p) => p.replace(/[^a-zA-Z0-9._-]/g, ""));
  const file = path.join(UPLOAD_ROOT, ...safe);
  if (!file.startsWith(UPLOAD_ROOT) || !fs.existsSync(file)) {
    return new Response("Not found", { status: 404 });
  }
  const ext = path.extname(file).toLowerCase();
  const download = new URL(request.url).searchParams.get("download") === "1";
  return new Response(fs.readFileSync(file), {
    headers: {
      "Content-Type": MIME[ext] || "application/octet-stream",
      ...(download ? { "Content-Disposition": `attachment; filename="${path.basename(file)}"` } : {}),
    },
  });
}
