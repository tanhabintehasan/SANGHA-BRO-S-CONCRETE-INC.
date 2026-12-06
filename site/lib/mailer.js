// Lead email notifications via SMTP (Gmail app password works: SMTP_USER + SMTP_PASS env vars).
// Recipients come from the `notify_emails` setting (editable in Admin → Global Settings).
import nodemailer from "nodemailer";
import { getSetting } from "./content.js";

const DEFAULT_RECIPIENTS = "mohammadmuslimbenhasan@gmail.com, sanghabrosconcrete@gmail.com";

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function sendLeadNotification(lead) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.warn("[mailer] SMTP_USER/SMTP_PASS not set — skipping email notification");
    return false;
  }
  const to = (await getSetting("notify_emails", DEFAULT_RECIPIENTS)) || DEFAULT_RECIPIENTS;

  const rows = Object.entries({
    Type: lead.type,
    Service: lead.service,
    Name: lead.name,
    Phone: lead.phone,
    Email: lead.email,
    "Project address": lead.address,
    Message: lead.message,
    ...Object.fromEntries(
      Object.entries(lead.details || {}).filter(([k]) => k !== "consent" && k !== "source")
    ),
    "Photos attached": (lead.photos || []).length,
  })
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `<tr><td style="padding:6px 10px;border:1px solid #ddd;font-weight:bold">${esc(k)}</td><td style="padding:6px 10px;border:1px solid #ddd">${esc(v)}</td></tr>`)
    .join("");

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"SANGHA BRO'S Website" <${user}>`,
    to,
    subject: `🔔 New ${lead.type} lead: ${lead.name} — ${lead.service || "General"}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:640px">
        <h2 style="color:#8a6f1d;margin-bottom:4px">New website lead</h2>
        <p style="color:#666;margin-top:0">Submitted on sanghabrosconcrete website · ${new Date().toLocaleString("en-CA")}</p>
        <table style="border-collapse:collapse;width:100%">${rows}</table>
        <p style="color:#666;font-size:13px;margin-top:14px">Reply directly to the customer by phone or email. Manage this lead in the admin panel → Leads Inbox.</p>
      </div>`,
  });
  return true;
}
