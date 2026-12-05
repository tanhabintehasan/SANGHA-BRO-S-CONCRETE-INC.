import { getDb } from "@/lib/db.js";
import { seedIfEmpty } from "@/lib/seed/index.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    seedIfEmpty();
    const fd = await request.formData();
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const service = String(fd.get("service") || "").trim();
    const message = String(fd.get("message") || "").trim();
    const consent = fd.get("consent") === "yes";

    if (!name || !phone) {
      return Response.json({ error: "Name and phone are required." }, { status: 400 });
    }
    if (!consent) {
      return Response.json({ error: "Consent is required (CASL)." }, { status: 400 });
    }

    getDb()
      .prepare(
        `INSERT INTO leads (type, service, name, phone, email, message, details)
         VALUES ('master', ?, ?, ?, ?, ?, ?)`
      )
      .run(service, name, phone, email, message, JSON.stringify({ consent: true, source: "master_form" }));

    return Response.json({ ok: true });
  } catch (err) {
    console.error("quote error", err);
    return Response.json({ error: "Something went wrong — please call 226-883-2185." }, { status: 500 });
  }
}
