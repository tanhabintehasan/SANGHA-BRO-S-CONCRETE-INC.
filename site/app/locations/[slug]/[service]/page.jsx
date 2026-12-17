import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getLocation, getService, listLocations, listServices,
  getSettings, phoneHref, waLink,
} from "@/lib/content.js";
import { SERVICE_LOCATION_ANGLES, CITY_SERVICE_FAQS } from "@/lib/seed/serviceLocations.js";
import { SERVICE_EXTRAS } from "@/lib/seed/serviceExtras.js";
import { LOCATION_DEEP_DIVE, LOCATION_PROBLEMS } from "@/lib/seed/locationExtras.js";
import { serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Faq from "@/components/Faq.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";
import DetailedQuoteForm from "@/components/DetailedQuoteForm.jsx";

export const revalidate = 60;

const SERVICE_IMAGES = {
  "basement-side-entrance": "/images/service-basement-side-entrance.webp",
  "side-door-installation": "/images/service-side-door-installation.webp",
  "egress-windows": "/images/service-egress-windows.webp",
  "concrete-slabs": "/images/service-concrete-slabs.webp",
  "city-permits": "/images/service-city-permits.webp",
};

export async function generateStaticParams() {
  const params = [];
  for (const l of await listLocations()) {
    for (const s of await listServices()) {
      params.push({ slug: l.slug, service: s.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const l = await getLocation(params.slug);
  const s = await getService(params.service);
  if (!l || !s) return {};
  const angle = SERVICE_LOCATION_ANGLES[l.slug]?.[s.slug] || "";
  return {
    title: `${s.name} in ${l.name} | Permits Handled, Free Written Quote`,
    description: `${s.name} in ${l.name} by a Brampton family crew — ${s.data.short} Free written quote: 226-883-2185.`,
    alternates: { canonical: `/locations/${l.slug}/${s.slug}` },
  };
}

export default async function ServiceLocationPage({ params }) {
  const l = await getLocation(params.slug);
  const s = await getService(params.service);
  if (!l || !s || !s.active || !l.active) notFound();

  const d = s.data;
  const settings = await getSettings();
  const wa = await waLink(`Hi SANGHA BRO'S CONCRETE INC., I'm in ${l.name} and I need ${s.name.toLowerCase()} work. I can send 3 photos.`);
  const img = SERVICE_IMAGES[s.slug] || "/images/projects-concrete-work-card.webp";
  const angle = SERVICE_LOCATION_ANGLES[l.slug]?.[s.slug] || d.short;
  const cityFaqs = CITY_SERVICE_FAQS[l.slug] || [];
  const faqs = [...cityFaqs, ...(d.faqs || []).slice(0, 4)];
  const otherServices = (await listServices()).filter((x) => x.slug !== s.slug);
  const otherCities = (await listLocations()).filter((x) => x.slug !== l.slug).slice(0, 5);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: `${s.name} in ${l.name}`, data: { h1: `${s.name} in ${l.name}` } }, `/locations/${l.slug}/${s.slug}`),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Service Areas", href: "/locations" },
            { name: l.name, href: `/locations/${l.slug}` },
            { name: s.name, href: `/locations/${l.slug}/${s.slug}` },
          ]),
        ]}
      />
      <div className="wrap section">
        <Link href={`/locations/${l.slug}`} className="backlink">← Back to {l.name}</Link>
        <Breadcrumbs items={[{ name: "Areas", href: "/locations" }, { name: l.name, href: `/locations/${l.slug}` }, { name: s.name }]} />
        <div className="hero-grid" style={{ marginBottom: 10 }}>
          <div>
            <h1>{s.name} in {l.name}</h1>
            <p className="lead">{angle}</p>
            <div className="hero-ctas">
              <a className="btn btn-gold" href="#detailed-quote">Get a {l.name} Quote</a>
              <a className="btn btn-outline" href={`tel:${phoneHref(settings.phone)}`} data-event="call_click">
                Call {settings.phone}
              </a>
            </div>
            <div className="trustbar">
              <span>✓ Permits Handled In-House</span>
              <span>✓ WSIB-Insured</span>
              <span>✓ Written Line-Item Quote</span>
            </div>
          </div>
          <div>
            <img src={img} alt={`${s.name} work in ${l.name} — SANGHA BRO'S CONCRETE INC., Brampton & GTA`} width="1024" height="683" fetchPriority="high" />
          </div>
        </div>

        <h2>{l.name} permit facts for {s.name.toLowerCase()} work</h2>
        <div className="codebox">
          <ul>
            {l.data.permitFacts.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </div>

        {d.costTable && (
          <>
            <h2>{d.costTable.title}</h2>
            {d.costTable.note && <p className="table-note">{d.costTable.note}</p>}
            <table>
              <thead>
                <tr><th>Item</th><th>2026 cost</th><th>What's included</th></tr>
              </thead>
              <tbody>
                {d.costTable.rows.map((r, i) => (
                  <tr key={i}>
                    <td><strong>{r[0]}</strong></td>
                    <td>{r[1]}</td>
                    <td>{r[2] || ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        <h2>{l.name} housing stock & this job</h2>
        <div className="split" style={{ alignItems: "start" }}>
          <p style={{ marginBottom: 0 }}>{l.data.housing}</p>
          <div className="split-img">
            <img
              src="/images/projects-concrete-work.webp"
              alt={`${s.name} crew at work on a ${l.name}-area project — SANGHA BRO'S CONCRETE INC.`}
              width="1024" height="681" loading="lazy"
              style={{ borderRadius: 12, border: "1px solid var(--line)" }}
            />
          </div>
        </div>

        {l.data.neighbourhoods?.length > 0 && (
          <p style={{ color: "var(--muted)", fontSize: "0.95rem", marginTop: 6 }}>
            <strong>We deliver {s.name.toLowerCase()} work across {l.name}:</strong>{" "}
            {l.data.neighbourhoods.join(", ")}.
          </p>
        )}

        {LOCATION_DEEP_DIVE[l.slug] && (
          <section>
            <h2>{LOCATION_DEEP_DIVE[l.slug].h2}</h2>
            <div dangerouslySetInnerHTML={{ __html: LOCATION_DEEP_DIVE[l.slug].html }} />
          </section>
        )}

        {LOCATION_PROBLEMS[l.slug] && (
          <section>
            <h2>Common {s.name.toLowerCase()} problems we fix in {l.name}</h2>
            <ul>
              {LOCATION_PROBLEMS[l.slug].map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </section>
        )}

        {SERVICE_EXTRAS[s.slug]?.map((sec, i) => (
          <section key={`x${i}`}>
            <h2>{sec.h2}</h2>
            <div dangerouslySetInnerHTML={{ __html: sec.html }} />
          </section>
        ))}

        {d.process && (
          <>
            <h2>How a {l.name} {s.name.toLowerCase()} job runs</h2>
            <div className="steps">
              {d.process.map((st, i) => (
                <div className="step" key={i}>
                  <span className="num">STEP {String(i + 1).padStart(2, "0")}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
              ))}
            </div>
          </>
        )}

        <Faq faqs={faqs} heading={`${s.name} in ${l.name} — questions`} />

        <DetailedQuoteForm
          serviceKey={`${d.formKey}-${l.slug}`}
          serviceName={`${s.name} in ${l.name}`}
          dynamicFields={d.formFields}
        />

        <h2>More in {l.name}</h2>
        <div className="trustbar">
          {otherServices.map((x) => (
            <Link key={x.slug} href={`/locations/${l.slug}/${x.slug}`}><span>{x.name} in {l.name}</span></Link>
          ))}
        </div>

        <h2>{s.name} in other cities</h2>
        <div className="trustbar">
          {otherCities.map((x) => (
            <Link key={x.slug} href={`/locations/${x.slug}/${s.slug}`}><span>{x.name}</span></Link>
          ))}
        </div>

        <div className="codebox" style={{ marginTop: 30 }}>
          <h3>{l.name}'s fastest quote</h3>
          <p>
            <a href={wa}
               target="_blank" rel="noopener" data-event="whatsapp_click">
              WhatsApp us 3 photos of your {l.name} project
            </a>{" "}
            — we reply with a ballpark, usually the same day. Or call{" "}
            <a href={`tel:${phoneHref(settings.phone)}`}>{settings.phone}</a>.
            Full service details: <Link href={`/services/${s.slug}`}>{s.name} service page →</Link>
          </p>
        </div>
      </div>
    </>
  );
}
