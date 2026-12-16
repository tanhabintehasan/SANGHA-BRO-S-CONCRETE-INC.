import { notFound } from "next/navigation";
import Link from "next/link";
import { getService, listServices, getSettings, phoneHref, waLink } from "@/lib/content.js";
import { serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Faq from "@/components/Faq.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";
import DetailedQuoteForm from "@/components/DetailedQuoteForm.jsx";
import Reveal from "@/components/Reveal.jsx";
import { SERVICE_EXTRAS } from "@/lib/seed/serviceExtras.js";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await listServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const s = await getService(params.slug);
  if (!s) return {};
  return {
    title: s.data.metaTitle,
    description: s.data.metaDesc,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

const SERVICE_IMAGES = {
  "basement-side-entrance": "/images/service-basement-side-entrance.webp",
  "side-door-installation": "/images/service-side-door-installation.webp",
  "egress-windows": "/images/service-egress-windows.webp",
  "concrete-slabs": "/images/service-concrete-slabs.webp",
  "city-permits": "/images/service-city-permits.webp",
};

const GALLERY_LABELS = {
  "basement-side-entrance": ["Excavation & shoring to footing depth", "Foundation cut with steel lintel", "Poured concrete stairs & landing"],
  "side-door-installation": ["Steel lintel set before the cut", "Diamond-saw cut, water-fed", "Steel door hung and sealed"],
  "egress-windows": ["Excavation to the weeping tile", "Drained window well installed", "Egress window — 0.35 m² opening"],
  "concrete-slabs": ["Vapour barrier & mesh on chairs", "The pour — 32 MPa ready-mix", "Trowel finish & saw-cut joints"],
  "city-permits": ["BCIN-stamped drawing set", "Site plan & elevations", "Municipal inspection sign-off"],
};

export default async function ServicePage({ params }) {
  const s = await getService(params.slug);
  if (!s) notFound();
  const d = s.data;
  const settings = await getSettings();
  const wa = await waLink();
  const cardImg = (SERVICE_IMAGES[s.slug] || "/images/projects-concrete-work.webp").replace(".webp", "-card.webp");
  const img = SERVICE_IMAGES[s.slug] || "/images/projects-concrete-work.webp";
  const gallery = GALLERY_LABELS[s.slug] || [];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(s, `/services/${s.slug}`),
          faqSchema(d.faqs),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: s.name, href: `/services/${s.slug}` },
          ]),
        ]}
      />
      <div className="wrap section">
        <Link href="/services" className="backlink">← Back to All Services</Link>
        <Breadcrumbs items={[{ name: "Services", href: "/services" }, { name: s.name }]} />
        <div className="hero-grid" style={{ marginBottom: 10 }}>
          <div>
            <h1>{d.h1}</h1>
            <p className="lead">{d.intro}</p>
            <div className="hero-ctas">
              <a className="btn btn-gold" href="#detailed-quote">Get a Detailed Quote</a>
              <a className="btn btn-outline" href={`tel:${phoneHref(settings.phone)}`} data-event="call_click">
                Call {settings.phone}
              </a>
            </div>
            <div className="trustbar">
              <span>✓ Permits Handled</span>
              <span>✓ WSIB-Insured</span>
              <span>✓ Written Line-Item Quote</span>
            </div>
          </div>
          <div>
            <img src={img} alt={`${s.name} by SANGHA BRO'S CONCRETE INC. — real job photo, Brampton & GTA`} width="1024" height="683" fetchPriority="high" />
          </div>
        </div>

        {d.codeBox && (
          <div className="codebox">
            <h3>{d.codeBox.title}</h3>
            <ul>
              {d.codeBox.items.map((it, i) => <li key={i}>{it}</li>)}
            </ul>
          </div>
        )}

        {d.costTable && (
          <Reveal>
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
          </Reveal>
        )}

        {d.sections?.map((sec, i) => (
          <section key={i}>
            <h2>{sec.h2}</h2>
            <div dangerouslySetInnerHTML={{ __html: sec.html }} />
          </section>
        ))}

        {SERVICE_EXTRAS[s.slug]?.map((sec, i) => (
          <Reveal key={`x${i}`}>
            <section>
              <h2>{sec.h2}</h2>
              <div dangerouslySetInnerHTML={{ __html: sec.html }} />
            </section>
          </Reveal>
        ))}

        {d.process && (
          <Reveal>
            <h2>How the job runs, step by step</h2>
            <div className="steps">
              {d.process.map((st, i) => (
                <div className="step" key={i}>
                  <span className="num">STEP {String(i + 1).padStart(2, "0")}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        )}

        <h2>Why SANGHA BRO'S for this job</h2>
        <div className="grid cols-3">
          {[
            ["Permits in-house", "We draw it, submit it, and stand in front of the inspector for it."],
            ["One family crew", "The people who quote your job are the people who build it — WSIB-insured."],
            ["Real numbers", "Line-itemed written quotes. The price we quote is the price you pay."],
          ].map(([t, x]) => (
            <div className="card" key={t}><h3>{t}</h3><p style={{ color: "var(--muted)", margin: 0 }}>{x}</p></div>
          ))}
        </div>

        {gallery.length > 0 && (
          <Reveal>
            <h2>Recent {s.name.toLowerCase()} work</h2>
            <div className="gallery">
              {gallery.map((g, i) => (
                <figure className="g-item" key={i}>
                  <img src={i % 2 === 0 ? cardImg : "/images/projects-concrete-work-card.webp"} alt={`${g} — ${s.name} by SANGHA BRO'S CONCRETE INC., Brampton`} width="1024" height="683" loading="lazy" />
                  <figcaption>{g} — Brampton & GTA</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        )}

        <Faq faqs={d.faqs} heading={`${s.name} FAQs`} />

        <DetailedQuoteForm
          serviceKey={d.formKey}
          serviceName={s.name}
          dynamicFields={d.formFields}
        />

        <div className="codebox" style={{ marginTop: 30 }}>
          <h3>Prefer to talk it through?</h3>
          <p>
            Call <a href={`tel:${phoneHref(settings.phone)}`}>{settings.phone}</a> (Mon–Sat, 7am–7pm) or{" "}
            <a href={wa} target="_blank" rel="noopener" data-event="whatsapp_click">WhatsApp us 3 photos</a>{" "}
            of your project for a fast ballpark.
          </p>
          <p style={{ marginBottom: 0 }}>
            Planning a legal basement apartment?{" "}
            <Link href="/legal-basement-package">See the bundle that combines this with everything else →</Link>
          </p>
        </div>
      </div>
    </>
  );
}
