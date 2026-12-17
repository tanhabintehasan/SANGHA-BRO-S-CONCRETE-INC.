import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getLocation, listLocations, listServices, getSettings, phoneHref, waLink,
} from "@/lib/content.js";
import { LOCATION_DEEP_DIVE, LOCATION_HOOD_DETAILS, LOCATION_PROBLEMS } from "@/lib/seed/locationExtras.js";
import { faqSchema, breadcrumbSchema, serviceSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Faq from "@/components/Faq.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";
import DetailedQuoteForm from "@/components/DetailedQuoteForm.jsx";
import VisualQuoteForm from "@/components/VisualQuoteForm.jsx";
import ServiceIcon from "@/components/ServiceIcon.jsx";
import DarkServiceMap from "@/components/DarkServiceMap.jsx";

const CITY_COORDS = {
  mississauga: [43.589, -79.644, 11],
  caledon: [43.866, -79.857, 11],
  georgetown: [43.649, -79.903, 12],
  milton: [43.518, -79.883, 12],
  vaughan: [43.837, -79.498, 11],
  etobicoke: [43.652, -79.565, 12],
  toronto: [43.653, -79.383, 11],
  gta: [43.68, -79.6, 9],
};

export const revalidate = 60;

const SERVICE_IMAGES = {
  "basement-side-entrance": "/images/service-basement-side-entrance-card.webp",
  "side-door-installation": "/images/service-side-door-installation-card.webp",
  "egress-windows": "/images/service-egress-windows-card.webp",
  "concrete-slabs": "/images/service-concrete-slabs-card.webp",
  "city-permits": "/images/service-city-permits-card.webp",
};

const SERVICE_ICONS = {
  "basement-side-entrance": "stairs",
  "side-door-installation": "door",
  "egress-windows": "window",
  "concrete-slabs": "slab",
  "city-permits": "permit",
};

function projectImage(caption) {
  const c = caption.toLowerCase();
  if (c.includes("egress") || c.includes("window")) return "/images/service-egress-windows-card.webp";
  if (c.includes("slab") || c.includes("pad") || c.includes("garage")) return "/images/service-concrete-slabs-card.webp";
  if (c.includes("door")) return "/images/service-side-door-installation-card.webp";
  if (c.includes("package") || c.includes("legal")) return "/images/legal-basement-package-card.webp";
  return "/images/service-basement-side-entrance-card.webp";
}

export async function generateStaticParams() {
  return (await listLocations()).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const l = await getLocation(params.slug);
  if (!l) return {};
  return {
    title: l.data.metaTitle,
    description: l.data.metaDesc,
    alternates: { canonical: `/locations/${l.slug}` },
  };
}

export default async function LocationPage({ params }) {
  const l = await getLocation(params.slug);
  if (!l) notFound();
  const d = l.data;
  const settings = await getSettings();
  const services = await listServices();
  const allLocations = await listLocations();
  const wa = await waLink(`Hi SANGHA BRO'S CONCRETE INC., I'm in ${l.name}. I'd like a free quote — I can send 3 photos of my project.`);
  const deepDive = LOCATION_DEEP_DIVE[l.slug];
  const hoodDetails = LOCATION_HOOD_DETAILS[l.slug] || [];
  const updated = new Date().toLocaleDateString("en-CA", { year: "numeric", month: "long" });

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: `${d.primaryService} in ${l.name}`, data: { h1: d.h1 } }, `/locations/${l.slug}`),
          faqSchema(d.faqs),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Service Areas", href: "/locations" },
            { name: l.name, href: `/locations/${l.slug}` },
          ]),
        ]}
      />
      <div className="wrap section">
        <Link href="/locations" className="backlink">← Back to All Service Areas</Link>
        <Breadcrumbs items={[{ name: "Service Areas", href: "/locations" }, { name: l.name }]} />

        {/* LOCAL HERO — city pitch left, 2-step quote form right */}
        <div className="hero-grid hero-form-grid" style={{ marginBottom: 10 }}>
          <div>
            <h1>{d.h1}</h1>
            <p className="lead">{d.intro}</p>
            <p style={{ fontSize: "0.85rem", color: "var(--gold-dark)", fontWeight: 700 }}>
              Updated for {updated} — pricing, neighbourhoods and permit details on this page are current.
            </p>
            <div className="trustbar">
              <span>✓ WSIB-Insured</span>
              <span>✓ Permits Handled In-House</span>
              <span>✓ No Travel Premium</span>
              <span>✓ Free Written Quote</span>
            </div>
            <div className="hero-ctas">
              <a className="btn btn-outline" href={`tel:${phoneHref(settings.phone)}`} data-event="call_click">
                Call {settings.phone}
              </a>
              <a className="btn btn-wa" href={wa} target="_blank" rel="noopener" data-event="whatsapp_click">
                WhatsApp 3 Photos
              </a>
            </div>
          </div>
          <div>
            <VisualQuoteForm />
          </div>
        </div>

        {/* ONE CARD PER SERVICE → passes authority to each [Service] in [City] page */}
        <h2>Our services in {l.name}</h2>
        <div className="grid cols-3">
          {services.map((s) => (
            <div className="card" key={s.slug}>
              <div className="card-img">
                <img
                  src={SERVICE_IMAGES[s.slug] || "/images/projects-concrete-work-card.webp"}
                  alt={`${s.name} work in ${l.name} — SANGHA BRO'S CONCRETE INC.`}
                  width="480" height="320" loading="lazy"
                />
                <ServiceIcon name={SERVICE_ICONS[s.slug] || "slab"} />
              </div>
              <h3>{s.name} in {l.name}</h3>
              <p style={{ color: "var(--muted)", margin: 0 }}>{s.data.short}</p>
              <Link className="card-link" href={`/locations/${l.slug}/${s.slug}`}>
                {s.name} in {l.name} →
              </Link>
            </div>
          ))}
        </div>

        <h2>{l.name} permit facts — what your project will need</h2>
        <div className="codebox">
          <ul>
            {d.permitFacts.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </div>

        <h2>{l.name} housing stock & how we build for it</h2>
        <p>{d.housing}</p>

        {deepDive && (
          <section>
            <h2>{deepDive.h2}</h2>
            <div dangerouslySetInnerHTML={{ __html: deepDive.html }} />
          </section>
        )}

        {LOCATION_PROBLEMS[l.slug] && (
          <section>
            <h2>Common problems we fix in {l.name}</h2>
            <ul>
              {LOCATION_PROBLEMS[l.slug].map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </section>
        )}

        {/* BANO-STYLE: per-neighbourhood detail paragraphs */}
        {hoodDetails.length > 0 && (
          <>
            <h2>Neighbourhoods we serve in {l.name}</h2>
            <div style={{ margin: "14px 0 22px" }}>
              <DarkServiceMap
                center={[CITY_COORDS[l.slug]?.[0] ?? 43.68, CITY_COORDS[l.slug]?.[1] ?? -79.55]}
                zoom={CITY_COORDS[l.slug]?.[2] ?? 11}
                focus={l.name}
                height={300}
              />
            </div>
            <p style={{ color: "var(--muted)" }}>
              We work these streets weekly. Here's what we actually see in each part of {l.name}:
            </p>
            {hoodDetails.map((h) => (
              <section key={h.name} style={{ marginTop: 18 }}>
                <h3 style={{ marginBottom: 6 }}>{h.name}</h3>
                <p style={{ color: "var(--muted)", marginBottom: 0 }}>{h.text}</p>
              </section>
            ))}
          </>
        )}

        <h2>Recent {l.name} projects</h2>
        <div className="gallery">
          {d.projects.map((proj, i) => (
            <figure className="g-item" key={i}>
              <img src={projectImage(proj.caption)} alt={`${proj.caption} — SANGHA BRO'S CONCRETE INC.`} width="480" height="320" loading="lazy" />
              <figcaption>{proj.caption}</figcaption>
            </figure>
          ))}
        </div>

        <Faq faqs={d.faqs} heading={`${l.name} questions, answered`} />

        <h2>Nearby areas we serve</h2>
        <div className="trustbar">
          {d.nearby.map((n) => {
            const match = allLocations.find((x) => x.name === n);
            return match ? (
              <Link key={n} href={`/locations/${match.slug}`}><span>{n}</span></Link>
            ) : (
              <span key={n}>{n}</span>
            );
          })}
        </div>

        <div style={{ marginTop: 34 }}>
          <DetailedQuoteForm
            serviceKey={`location-${l.slug}`}
            serviceName={`${d.primaryService} in ${l.name}`}
            dynamicFields={[
              { name: "serviceNeeded", label: `What do you need in ${l.name}?`, type: "select", options: [...services.map((s) => s.name), "Legal Basement Package", "Not sure"] },
              { name: "propertyType", label: "Property type", type: "select", options: ["Detached", "Semi-detached", "Townhouse", "Bungalow", "Other"] },
            ]}
          />
        </div>

        <div className="codebox" style={{ marginTop: 30 }}>
          <h3>{l.name}'s fastest quote</h3>
          <p>
            <a href={wa} target="_blank" rel="noopener" data-event="whatsapp_click">
              WhatsApp us 3 photos of your {l.name} project
            </a>{" "}
            and we'll reply with a ballpark, usually the same day. Or call{" "}
            <a href={`tel:${phoneHref(settings.phone)}`}>{settings.phone}</a>.
          </p>
        </div>
      </div>
    </>
  );
}
