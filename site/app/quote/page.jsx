import { getSettings, listServices, phoneHref, waLink } from "@/lib/content.js";
import { breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";
import MasterQuoteForm from "@/components/MasterQuoteForm.jsx";

export const revalidate = 60;

export const metadata = {
  title: "Get a Free Quote | Concrete Contractor Brampton & GTA",
  description:
    "Free, written, line-itemed concrete quotes in Brampton & the GTA. Side entrances, egress windows, slabs, permits. Booked in 30 seconds: 226-883-2185.",
  alternates: { canonical: "/quote" },
};

const NEXT_STEPS = [
  { title: "You send the form", text: "Thirty seconds. Name, phone, what you need — that's enough to start." },
  { title: "We call you back", text: "Within one business day, from a member of the family — not a call centre." },
  { title: "Free site visit", text: "We measure, check zoning and assess your foundation at no charge." },
  { title: "Written quote", text: "Line-itemed: scope, permits, materials, price. Compare it properly." },
];

export default async function QuotePage() {
  const settings = await getSettings();
  const services = await listServices();
  const wa = await waLink();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Get a Free Quote", href: "/quote" }])} />
      <div className="wrap section">
        <Breadcrumbs items={[{ name: "Get a Free Quote" }]} />
        <div className="hero-grid hero-form-grid">
          <div>
            <h1>Get Your Free Concrete Quote</h1>
            <p className="lead">
              Side entrances, egress windows, concrete slabs, side doors and
              city permits — quoted in writing, line by line, after a free site
              visit anywhere in Brampton or the GTA.
            </p>
            <div className="trustbar">
              <span>✓ No obligation</span>
              <span>✓ Written, line-itemed</span>
              <span>✓ Reply within 1 business day</span>
            </div>
            <h2>What happens next</h2>
            <div className="steps" style={{ gridTemplateColumns: "1fr 1fr" }}>
              {NEXT_STEPS.map((s, i) => (
                <div className="step" key={s.title}>
                  <span className="num">STEP {String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
            <div className="codebox">
              <h3>Faster: send 3 photos</h3>
              <p style={{ marginBottom: 0 }}>
                <a href={wa} target="_blank" rel="noopener" data-event="whatsapp_click">WhatsApp us 3 photos</a>{" "}
                of your foundation, side yard or basement — we quote from pictures
                every day. Or call <a href={`tel:${phoneHref(settings.phone)}`}>{settings.phone}</a> (Mon–Sat, 7am–7pm).
              </p>
            </div>
            <img
              src="/images/about-family-crew-brampton.webp"
              alt="The SANGHA BRO'S crew at work — the family that answers when you request a quote"
              width="1024" height="768" loading="lazy"
              style={{ borderRadius: 12, border: "1px solid var(--line)", marginTop: 24 }}
            />
            <p style={{ color: "var(--muted)", fontSize: "0.92rem" }}>
              Have project details and photos ready? Use the detailed form on
              any <a href="/#services">service page</a> for the most accurate quote.
            </p>
          </div>
          <div>
            <MasterQuoteForm services={services} />
          </div>
        </div>
      </div>
    </>
  );
}
