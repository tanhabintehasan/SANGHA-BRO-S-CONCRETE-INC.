import { createLead } from "@/lib/content.js";
import { sendLeadNotification } from "@/lib/mailer.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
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

    await createLead({
      type: "master",
      service,
      name,
      phone,
      email,
      message,
      details: { consent: true, source: "master_form" },
    });

    sendLeadNotification({
      type: "master", service, name, phone, email, message,
      details: { source: "master_form" },
    }).catch((e) => console.error("[mailer]", e.message));

    return Response.json({ ok: true });
  } catch (err) {
    console.error("quote error", err);
    return Response.json({ error: "Something went wrong — please call 226-883-2185." }, { status: 500 });
  }
}
