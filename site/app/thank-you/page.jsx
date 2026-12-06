import { getSettings, phoneHref, waLink } from "@/lib/content.js";

export const metadata = {
  title: "Thank You — We Have Your Request",
  robots: { index: false },
};

export default async function ThankYouPage({ searchParams }) {
  const settings = await getSettings();
  const wa = await waLink();
  const type = searchParams?.type === "detailed" ? "detailed quote request" : "quote request";
  return (
    <div className="wrap section" style={{ maxWidth: 720, textAlign: "center" }}>
      <h1>Thank you — your {type} is in.</h1>
      <p className="lead" style={{ fontSize: "1.08rem" }}>
        A member of the family — not a call centre — will contact you, usually
        within one business day. Want a faster answer?
      </p>
      <div className="hero-ctas" style={{ justifyContent: "center" }}>
        <a className="btn btn-wa" href={wa} target="_blank" rel="noopener" data-event="whatsapp_click">
          WhatsApp us 3 photos now
        </a>
        <a className="btn btn-outline" href={`tel:${phoneHref(settings.phone)}`} data-event="call_click">
          Call {settings.phone}
        </a>
      </div>
      <p style={{ marginTop: 24, color: "var(--muted)", fontSize: "0.9rem" }}>
        You consented to be contacted about your inquiry. Withdraw anytime:
        see our <a href="/privacy">Privacy & CASL page</a>.
      </p>
    </div>
  );
}
