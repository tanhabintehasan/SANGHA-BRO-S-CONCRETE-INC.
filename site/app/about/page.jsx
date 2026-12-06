import { getPage, getSettings, phoneHref } from "@/lib/content.js";
import { breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";

export const revalidate = 60;

export async function generateMetadata() {
  const p = await getPage("about");
  return { title: p.title, description: p.meta, alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const p = await getPage("about");
  const settings = await getSettings();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, { name: "About", href: "/about" }])} />
      <div className="wrap section" style={{ maxWidth: 820 }}>
        <Breadcrumbs items={[{ name: "About" }]} />
        <h1>{p.h1}</h1>
        <p className="lead">{p.intro}</p>
        <img
          src="/images/about-family-crew-brampton.webp"
          alt="A SANGHA BRO'S crew member cutting steel on a job site — real work, no subcontractors"
          width="1024" height="768"
          style={{ borderRadius: 12, border: "1px solid var(--line)", margin: "10px 0 26px" }}
        />
        <div dangerouslySetInnerHTML={{ __html: p.body }} />
        <h2>The family behind the name</h2>
        <p style={{ color: "var(--muted)" }}>
          SANGHA BRO'S is exactly what it sounds like — brothers.
          {settings.founder_name && <> Founded by <strong>{settings.founder_name}</strong></>}
          {settings.founding_year && <> in <strong>{settings.founding_year}</strong></>}.
          You deal directly with the people doing the work, from the first site
          visit to the last inspection.
        </p>
        <div className="grid cols-3">
          {[
            ["The Brothers", "Owners & working leads", "Quoting, permits, and on the tools for every job."],
            ["The Concrete Crew", "Forming & finishing", "Excavation, cutting, forming, pouring and finishing."],
            ["The Permit Desk", "Drawings & inspections", "BCIN-coordinated drawing sets and municipal inspection booking."],
          ].map(([t, role, d]) => (
            <div className="card" key={t}>
              <h3>{t}</h3>
              <p style={{ margin: 0, fontWeight: 700, color: "var(--gold-dark)" }}>{role}</p>
              <p style={{ margin: 0, color: "var(--muted)" }}>{d}</p>
            </div>
          ))}
        </div>
        <div className="codebox">
          <h3>Talk to the family</h3>
          <p>
            Call <a href={`tel:${phoneHref(settings.phone)}`}>{settings.phone}</a> ·{" "}
            <a href={`mailto:${settings.email}`}>{settings.email}</a> ·{" "}
            {settings.street}, {settings.city}
          </p>
        </div>
      </div>
    </>
  );
}
