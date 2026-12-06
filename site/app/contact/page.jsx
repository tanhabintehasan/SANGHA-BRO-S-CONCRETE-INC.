import { getPage, getSettings, listServices, phoneHref, waLink } from "@/lib/content.js";
import { breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";
import MasterQuoteForm from "@/components/MasterQuoteForm.jsx";

export const revalidate = 60;

export async function generateMetadata() {
  const p = await getPage("contact");
  return { title: p.title, description: p.meta, alternates: { canonical: "/contact" } };
}

export default async function ContactPage() {
  const p = await getPage("contact");
  const settings = await getSettings();
  const services = await listServices();
  const wa = await waLink();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }])} />
      <div className="wrap section" style={{ maxWidth: 860 }}>
        <Breadcrumbs items={[{ name: "Contact" }]} />
        <h1>{p.h1}</h1>
        <p className="lead">{p.intro}</p>
        <img
          src="/images/contact-office-brampton.webp"
          alt="A suburban GTA home — the kind of property SANGHA BRO'S CONCRETE works on across Brampton"
          width="1024" height="768"
          style={{ borderRadius: 12, border: "1px solid var(--line)", margin: "10px 0 26px" }}
        />

        <div className="grid cols-3" style={{ margin: "26px 0" }}>
          <div className="card">
            <h3>Call</h3>
            <p style={{ margin: 0 }}>
              <a href={`tel:${phoneHref(settings.phone)}`} data-event="call_click">{settings.phone}</a><br />
              <span style={{ color: "var(--muted)" }}>{settings.hours}</span>
            </p>
          </div>
          <div className="card">
            <h3>WhatsApp</h3>
            <p style={{ margin: 0 }}>
              <a href={wa} target="_blank" rel="noopener" data-event="whatsapp_click">
                Send 3 photos for a fast ballpark
              </a>
            </p>
          </div>
          <div className="card">
            <h3>Visit / Write</h3>
            <p style={{ margin: 0, color: "var(--muted)" }}>
              {settings.street}, {settings.city}, {settings.province} {settings.postal}<br />
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          </div>
        </div>

        <MasterQuoteForm services={services} heading="Or send the form — we call you back" />
      </div>
    </>
  );
}
