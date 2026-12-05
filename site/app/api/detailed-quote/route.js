import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";
import { getDb } from "@/lib/db.js";
import { seedIfEmpty } from "@/lib/seed/index.js";

export const dynamic = "force-dynamic";

const UPLOAD_ROOT = path.join(process.cwd(), "data", "uploads");
const ALLOWED = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const MAX_FILES = 5;
const MAX_SIZE = 10 * 1024 * 1024; // 10MB each

export async function POST(request) {
  try {
    seedIfEmpty();
    const fd = await request.formData();
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const address = String(fd.get("address") || "").trim();
    const message = String(fd.get("message") || "").trim();
    const serviceName = String(fd.get("serviceName") || "").trim();
    const serviceKey = String(fd.get("serviceKey") || "").trim();
    const consent = fd.get("consent") === "yes";

    if (!name || !phone || !address) {
      return Response.json({ error: "Name, phone and project address are required." }, { status: 400 });
    }
    if (!consent) {
      return Response.json({ error: "Consent is required (CASL)." }, { status: 400 });
    }

    // Collect everything else as structured details
    const details = { consent: true };
    for (const [k, v] of fd.entries()) {
      if (["name", "phone", "email", "address", "message", "serviceName", "serviceKey", "consent", "photos"].includes(k)) continue;
      if (typeof v === "string" && v.trim()) details[k] = v.trim();
    }

    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO leads (type, service, name, phone, email, message, address, details)
         VALUES ('detailed', ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(serviceName || serviceKey, name, phone, email, message, address, JSON.stringify(details));
    const leadId = Number(result.lastInsertRowid);

    // Save photos
    const photos = fd.getAll("photos").filter((f) => f && typeof f !== "string" && f.size > 0);
    const saved = [];
    if (photos.length) {
      const dir = path.join(UPLOAD_ROOT, String(leadId));
      fs.mkdirSync(dir, { recursive: true });
      for (const file of photos.slice(0, MAX_FILES)) {
        const ext = path.extname(file.name || "").toLowerCase();
        if (!ALLOWED.has(ext)) continue;
        if (file.size > MAX_SIZE) continue;
        const fname = `${crypto.randomBytes(6).toString("hex")}${ext}`;
        const buf = Buffer.from(await file.arrayBuffer());
        fs.writeFileSync(path.join(dir, fname), buf);
        saved.push(`/api/uploads/${leadId}/${fname}`);
      }
      if (saved.length) {
        db.prepare("UPDATE leads SET photos = ? WHERE id = ?").run(JSON.stringify(saved), leadId);
      }
    }

    return Response.json({ ok: true, leadId, photos: saved.length });
  } catch (err) {
    console.error("detailed quote error", err);
    return Response.json({ error: "Something went wrong — please call 226-883-2185." }, { status: 500 });
  }
}
