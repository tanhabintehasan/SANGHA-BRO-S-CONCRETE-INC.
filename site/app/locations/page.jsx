import Link from "next/link";
import { listLocations, listServices } from "@/lib/content.js";
import { breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";
import DarkServiceMap from "@/components/DarkServiceMap.jsx";
import ServiceIcon from "@/components/ServiceIcon.jsx";

export const revalidate = 60;

export const metadata = {
  title: "Service Areas | Brampton, Mississauga, Caledon & the GTA",
  description:
    "SANGHA BRO'S CONCRETE serves Brampton, Mississauga, Caledon, Georgetown, Milton, Vaughan, Etobicoke and Toronto — side entrances, egress windows, slabs & permits.",
  alternates: { canonical: "/locations" },
};

const CITY_IMAGES = {
  mississauga: "/images/service-egress-windows-card.webp",
  caledon: "/images/contact-office-brampton-card.webp",
  georgetown: "/images/service-basement-side-entrance-card.webp",
  milton: "/images/legal-basement-package-card.webp",
  vaughan: "/images/service-concrete-slabs-card.webp",
  etobicoke: "/images/service-side-door-installation-card.webp",
  toronto: "/images/service-city-permits-card.webp",
  gta: "/images/projects-concrete-work-card.webp",
};

const CITY_TAGLINES = {
  mississauga: "1970s Streetsville stock to Erin Mills two-storeys — clean cuts, wide yards.",
  caledon: "Wide rural lots, septic checks and conservation screening done upfront.",
  georgetown: "Block and stone foundations in the core — engineer-reviewed before any cut.",
  milton: "2000s subdivisions with deep poured basements — our most predictable jobs.",
  vaughan: "Big Woodbridge and Maple detached homes — ideal side-entrance candidates.",
  etobicoke: "Post-war bungalows — the best-value cut-down doors and short stairwells in the GTA.",
  toronto: "Tight lots, old foundations, long permit queue — we plan all three honestly.",
  gta: "Eight municipal systems, one permit desk, one crew for all of it.",
};

export default async function LocationsIndex() {
  const locations = await listLocations();
  const services = await listServices();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Service Areas", href: "/locations" }])} />
      <div className="wrap section">
        <Breadcrumbs items={[{ name: "Service Areas" }]} />
        <h1>Where We Serve — Brampton & the GTA</h1>
        <p className="lead" style={{ maxWidth: 760 }}>
          Our crews leave from 8 Huttonville Drive in Brampton every morning and
          build across nine cities. Every city gets the same crew, the same
          written-quote process, and its own municipal permit system handled
          natively — no travel premium, no outsourced paperwork, no "we don't
          go there."
        </p>

        <div className="statband">
          <div className="sb"><b>9</b><span>cities served weekly</span></div>
          <div className="sb"><b>5</b><span>concrete services</span></div>
          <div className="sb"><b>40+</b><span>city × service pages</span></div>
          <div className="sb"><b>1</b><span>crew & permit desk</span></div>
        </div>

        <div style={{ margin: "26px 0" }}>
          <DarkServiceMap center={[43.68, -79.6]} zoom={9} height={360} />
        </div>

        <div className="split" style={{ margin: "30px 0" }}>
          <div className="split-img">
            <img
              src="/images/projects-concrete-work.webp"
              alt="SANGHA BRO'S crew pouring concrete on a GTA job site — the same crew serves every city we list"
              width="1024" height="681" loading="lazy"
            />
          </div>
          <div>
            <h2 style={{ marginTop: 0 }}>One crew, every city</h2>
            <p style={{ color: "var(--muted)" }}>
              No subcontractors, no travel premiums, no "we don't go there." The
              family crew that quotes your job in Brampton is the crew that
              builds it in Mississauga, Milton or Toronto — with the permit
              process for your specific city handled by our own desk.
            </p>
          </div>
        </div>

        <h2>Choose your city</h2>
        <p style={{ maxWidth: 760, color: "var(--muted)" }}>
          Every city below has its own page with its permit rules, housing stock,
          the neighbourhoods we work, common problems we fix there, and one card
          per service. Pick yours — the details change at every municipal border,
          and we build for the city you're actually in.
        </p>
        <div className="grid cols-2">
          {locations.map((l) => (
            <div className="card" key={l.slug}>
              <div className="card-img">
                <img
                  src={CITY_IMAGES[l.slug] || "/images/projects-concrete-work-card.webp"}
                  alt={`Concrete work in ${l.name} — SANGHA BRO'S CONCRETE INC.`}
                  width="480" height="320" loading="lazy"
                />
              </div>
              <h3><Link href={`/locations/${l.slug}`}>{l.name}</Link></h3>
              <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--muted)" }}>
                {CITY_TAGLINES[l.slug]}
              </p>
              <p style={{ margin: "6px 0 0", fontSize: "0.85rem" }}>
                {services.map((s, i) => (
                  <span key={s.slug}>
                    {i > 0 && " · "}
                    <Link href={`/locations/${l.slug}/${s.slug}`}>{s.name}</Link>
                  </span>
                ))}
              </p>
              <Link className="card-link" href={`/locations/${l.slug}`}>
                All services in {l.name} →
              </Link>
            </div>
          ))}
        </div>

        <div className="codebox" style={{ marginTop: 30 }}>
          <h3>Your city isn't listed?</h3>
          <p style={{ marginBottom: 0 }}>
            If you're inside the GTA, we're in range. Call{" "}
            <a href="tel:+12268832185">226-883-2185</a> or{" "}
            <Link href="/quote">request a free estimate</Link> and we'll confirm
            your address on the first call.
          </p>
        </div>
      </div>
    </>
  );
}
