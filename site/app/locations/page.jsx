import Link from "next/link";
import { listLocations, listServices } from "@/lib/content.js";
import { breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";
import DarkServiceMap from "@/components/DarkServiceMap.jsx";

export const revalidate = 60;

export const metadata = {
  title: "Service Areas | Brampton, Mississauga, Caledon & the GTA",
  description:
    "SANGHA BRO'S CONCRETE serves Brampton, Mississauga, Caledon, Georgetown, Milton, Vaughan, Etobicoke and Toronto — side entrances, egress windows, slabs & permits.",
  alternates: { canonical: "/locations" },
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
          Our crews leave from 8 Huttonville Drive in Brampton every morning.
          Every city below gets the same crew, the same written-quote process,
          and its own municipal permit system handled natively — no travel
          premium, no outsourced paperwork.
        </p>

        <div style={{ margin: "26px 0" }}>
          <DarkServiceMap center={[43.68, -79.6]} zoom={9} height={360} />
        </div>

        <div className="grid cols-3">
          {locations.map((l) => (
            <div className="card" key={l.slug}>
              <h3><Link href={`/locations/${l.slug}`}>{l.name}</Link></h3>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--muted)" }}>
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
