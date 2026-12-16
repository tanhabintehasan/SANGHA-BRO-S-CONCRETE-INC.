import Link from "next/link";
import { listServices, getSettings, phoneHref } from "@/lib/content.js";
import { breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";
import ServiceIcon from "@/components/ServiceIcon.jsx";

const SERVICE_ICONS = {
  "basement-side-entrance": "stairs",
  "side-door-installation": "door",
  "egress-windows": "window",
  "concrete-slabs": "slab",
  "city-permits": "permit",
};

export const revalidate = 60;

export const metadata = {
  title: "Concrete Services in Brampton & the GTA | Side Entrances, Egress, Slabs",
  description:
    "All five SANGHA BRO'S CONCRETE services: basement side entrances, side doors, egress window enlargement, concrete slabs and city permits — Brampton & GTA.",
  alternates: { canonical: "/services" },
};

const SERVICE_IMAGES = {
  "basement-side-entrance": "/images/service-basement-side-entrance-card.webp",
  "side-door-installation": "/images/service-side-door-installation-card.webp",
  "egress-windows": "/images/service-egress-windows-card.webp",
  "concrete-slabs": "/images/service-concrete-slabs-card.webp",
  "city-permits": "/images/service-city-permits-card.webp",
};

const SERVICE_ALTS = {
  "basement-side-entrance": "Poured concrete steps with brick retaining wall — basement side entrance work in Brampton",
  "side-door-installation": "Steel entry door installed on a house — side door installation in Brampton",
  "egress-windows": "Basement window well cover on a brick foundation wall — egress window installation in Brampton",
  "concrete-slabs": "Workers pouring concrete over rebar mesh — concrete slab work in Brampton",
  "city-permits": "Architectural blueprints — building permit drawings handled in Brampton",
};

export default async function ServicesIndex() {
  const services = await listServices();
  const settings = await getSettings();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Services", href: "/services" }])} />
      <div className="wrap section">
        <Breadcrumbs items={[{ name: "Services" }]} />
        <h1>Our Concrete Services</h1>
        <p className="lead" style={{ maxWidth: 760 }}>
          The five services on our business card — each one permitted, inspected
          and built by our own WSIB-insured family crew, with permit drawings
          and city paperwork handled in-house. Free written quotes across
          Brampton and the GTA.
        </p>
        <div className="grid cols-3" style={{ marginTop: 28 }}>
          {services.map((s) => (
            <div className="card" key={s.slug}>
              <div className="card-img">
                <img
                  src={SERVICE_IMAGES[s.slug] || "/images/projects-concrete-work.webp"}
                  alt={SERVICE_ALTS[s.slug] || `${s.name} — SANGHA BRO'S CONCRETE INC., Brampton`}
                  width="1024" height="683" loading="lazy"
                />
                <ServiceIcon name={SERVICE_ICONS[s.slug] || "slab"} />
              </div>
              <h3>{s.name}</h3>
              <p style={{ color: "var(--muted)", margin: 0 }}>{s.data.short}</p>
              <Link className="card-link" href={`/services/${s.slug}`}>
                {s.name} details →
              </Link>
            </div>
          ))}
          <div className="card" style={{ borderColor: "var(--gold)" }}>
            <div className="card-img">
              <img
                src="/images/legal-basement-package-card.webp"
                alt="Renovated basement interior — the end result of the legal basement package in Brampton"
                width="1024" height="747" loading="lazy"
              />
              <ServiceIcon name="bundle" />
            </div>
            <h3>Legal Basement Package</h3>
            <p style={{ color: "var(--muted)", margin: 0 }}>
              Side entrance + egress windows + slab + permits, bundled for a
              legal second unit. One crew, one permit, one price.
            </p>
            <Link className="card-link" href="/legal-basement-package">See the package →</Link>
          </div>
        </div>
        <div className="codebox" style={{ marginTop: 30 }}>
          <h3>Not sure which service you need?</h3>
          <p style={{ marginBottom: 0 }}>
            Call <a href={`tel:${phoneHref(settings.phone)}`}>{settings.phone}</a> and describe
            the job in plain words — we'll tell you which of the five it is and
            what it should cost. Or <Link href="/quote">get a free written quote</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
