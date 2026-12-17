import Link from "next/link";
import { getPage, getSettings, listServices, listLocations, phoneHref, waLink } from "@/lib/content.js";
import { localBusinessSchema, faqSchema, breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Faq from "@/components/Faq.jsx";
import MasterQuoteForm from "@/components/MasterQuoteForm.jsx";
import VisualQuoteForm from "@/components/VisualQuoteForm.jsx";
import DarkServiceMap from "@/components/DarkServiceMap.jsx";
import Reveal from "@/components/Reveal.jsx";
import ServiceIcon from "@/components/ServiceIcon.jsx";
import Stats from "@/components/Stats.jsx";

const SERVICE_ICONS = {
  "basement-side-entrance": "stairs",
  "side-door-installation": "door",
  "egress-windows": "window",
  "concrete-slabs": "slab",
  "city-permits": "permit",
};

export const revalidate = 60;

export async function generateMetadata() {
  const p = await getPage("home");
  return { title: p.title, description: p.meta, alternates: { canonical: "/" } };
}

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

const PROCESS = [
  { title: "Free site visit", text: "Side-yard width, foundation depth and type, grading, utility flags, survey check — measured in about 40 minutes, at no charge." },
  { title: "Written line-item quote", text: "Every item priced separately: excavation, lintel, 32 MPa pour, membrane, drain tie-in, door, permit fees. Compare it against anyone." },
  { title: "Drawings & permits", text: "BCIN-coordinated set — site plan, floor plans, elevations, lintel details — submitted complete the first time. Brampton review: 8–12 weeks." },
  { title: "The build", text: "Our own crew and machines: excavation and shoring, diamond-saw cut, poured stairs and walls, waterproofing, drainage. Typically 1–2 weeks." },
  { title: "Inspections", text: "Footing stage, structure, and final — we book them, attend them, and fix anything the examiner flags. You never chase the City." },
  { title: "Handover", text: "Permit sign-off documents, timestamped photos of footings and drainage, cure dates, and care instructions — one package for your records." },
];

const WHY = [
  ["WSIB-insured, certificates upfront", "Every quote arrives with our WSIB clearance and $2M liability certificates attached — before we touch your yard."],
  ["Permits from our own desk", "BCIN-coordinated drawings, submission, examiner responses, inspection booking. Brampton review runs 8–12 weeks — we track it, you don't."],
  ["The crew you meet is the crew that builds", "The same family that measures your side yard on Monday is pouring your stairs the week the permit issues. No subcontractor roulette."],
  ["Brampton HQ, 20 minutes out", "Based at 8 Huttonville Dr — Bramalea to Castlemore is our morning route, and there is no travel charge inside our 9-city service area."],
  ["Written numbers, not ranges", "Your estimate is line-itemed: excavation, lintel, 32 MPa pour, membrane, drain tie-in, door, permit fees. The price we write is the price you pay."],
  ["The bundle nobody else offers", "Side entrance + egress windows + slab + permits in one contract for legal second units — the only Brampton concrete contractor that packages it."],
];

const BRAMPTON_HOODS = [
  "Bramalea", "Springdale", "Mount Pleasant", "Castlemore", "Fletcher's Meadow",
  "Heart Lake", "Downtown Brampton", "Snelgrove", "Huttonville", "Credit Valley",
  "Vales of Castlemore", "Bram West", "Sandalwood", "Madoc", "Fletcher's Creek",
];

const STATS = [
  ["5", "Concrete services, one crew"],
  ["9", "GTA cities served"],
  ["1", "Permit track per project"],
  ["100%", "Written, line-itemed quotes"],
];

const COMPARE = [
  ["Permit drawings & submission", "In-house, included", "Usually outsourced — or left to you"],
  ["Who builds your job", "The family crew that quoted it", "Subcontractors you never met"],
  ["Side entrance + egress + slab bundle", "One crew, one permit track", "Three separate contractors"],
  ["Pricing", "Written, line-itemed before we dig", "Vague ranges, extras later"],
  ["After the build", "Inspections booked & closed by us", "You chase the inspector"],
];

export default async function HomePage() {
  const p = await getPage("home");
  const settings = await getSettings();
  const services = await listServices();
  const locations = await listLocations();
  const wa = await waLink();

  return (
    <>
      <JsonLd data={[await localBusinessSchema(), faqSchema(p.faqs), breadcrumbSchema([{ name: "Home", href: "/" }])]} />

      {/* HERO — Bano/Cleannit pattern: pitch left, quote form right, above the fold */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid hero-form-grid">
            <div>
              <h1>{p.h1}</h1>
              <p className="lead">{p.intro}</p>
              <div className="hero-ctas">
                <a className="btn btn-gold" href="/quote">Get a Free Estimate</a>
                <a className="btn btn-outline" href={`tel:${phoneHref(settings.phone)}`} data-event="call_click">
                  Call {settings.phone}
                </a>
              </div>
            </div>
            <div>
              <VisualQuoteForm />
            </div>
          </div>

          {/* Single proof band: badges + stats in one designed container */}
          <div className="proof-band">
            <div className="proof-badges">
              <span>✓ WSIB-Insured</span>
              <span>✓ Permits & Drawings In-House</span>
              <span>✓ OBC-Compliant Work</span>
              <span>✓ Free Estimates</span>
              <span>✓ Brampton Family Team</span>
            </div>
            <div className="proof-divider" aria-hidden="true"></div>
            <Stats stats={STATS} />
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <Reveal>
          <div className="split">
            <div className="split-img">
              <img
                src="/images/hero-side-entrance-brampton-card.webp"
                alt="Mini excavator on a residential job site — the kind of machine we use for tight Brampton side-yard digs"
                width="1024" height="683" loading="lazy"
              />
            </div>
            <div>
              <div className="sec-label"><span className="num">01</span><span className="lbl">Who we are</span></div>
              <h2 style={{ marginTop: 0 }}>A Brampton family crew that cuts, pours & permits</h2>
              <p style={{ color: "var(--muted)" }}>
                We run our own mini excavator, our own diamond chain saws and
                our own permit desk — no rentals billed to your job, no
                subcontractors learning on your foundation. Every project starts
                with a free site visit and ends with a signed-off municipal
                inspection you can show your insurer and your buyer.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-gold" href="/quote">Get a Free Estimate</a>
                <a className="btn btn-outline" href={`tel:${phoneHref(settings.phone)}`} data-event="call_click">
                  Call {settings.phone}
                </a>
              </div>
            </div>
          </div>
          <div className="sec-label"><span className="num">02</span><span className="lbl">Our services</span></div>
          <h2 style={{ marginTop: 0 }}>Our Concrete Services</h2>
          <p style={{ maxWidth: 760, color: "var(--muted)" }}>
            The five services on our business card — from a $1,200 shed pad to a
            full below-grade side entrance at $10,000–$15,000, permitted and
            inspected. If it involves cutting, pouring or permitting concrete in
            a Brampton basement, it's on this list; if it isn't, we don't do it.
          </p>
          <div className="grid cols-3">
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
                <Link className="card-link" href={`/services/${s.slug}`}>Learn more →</Link>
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
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <Reveal>
          <div className="sec-label"><span className="num">03</span><span className="lbl">Compare</span></div>
          <h2 style={{ marginTop: 0 }}>SANGHA BRO'S vs. a typical concrete contractor</h2>
          <table>
            <thead>
              <tr><th>What matters</th><th>SANGHA BRO'S</th><th>Typical contractor</th></tr>
            </thead>
            <tbody>
              {COMPARE.map(([a, b, c]) => (
                <tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>
              ))}
            </tbody>
          </table>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
          <div className="sec-label"><span className="num">04</span><span className="lbl">Why us</span></div>
          <h2 style={{ marginTop: 0 }}>Why Brampton homeowners call us</h2>
          <div className="grid cols-3" style={{ marginTop: 22 }}>
            {WHY.map(([t, d]) => (
              <div className="card" key={t}>
                <h3>{t}</h3>
                <p style={{ color: "var(--muted)", margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <Reveal>
          <div className="sec-label"><span className="num">05</span><span className="lbl">How it works</span></div>
          <h2 style={{ marginTop: 0 }}>How every project runs</h2>
          <div className="steps" style={{ marginTop: 22 }}>
            {PROCESS.map((s, i) => (
              <div className="step" key={s.title}>
                <span className="num">STEP {String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="codebox" style={{ marginTop: 28 }}>
            <h3>After the site visit, you get it in writing</h3>
            <p style={{ marginBottom: 0 }}>
              No numbers scribbled on a business card. Your written estimate
              lists the scope, the permit applications included, the inspections
              we book, the materials, and the price — so you can compare it
              properly against any other quote.
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="areas">
        <div className="wrap">
          <Reveal>
          <div className="sec-label"><span className="num">06</span><span className="lbl">Where we serve</span></div>
          <h2 style={{ marginTop: 0 }}>Where we serve — Brampton & 8 GTA cities</h2>
          <p style={{ maxWidth: 760, color: "var(--muted)" }}>
            Our crews leave from 8 Huttonville Drive in Brampton every morning.
            Every city below gets the same crew, the same written-quote process,
            and its own municipal permit system handled natively — no travel
            premium, no outsourced paperwork.
          </p>
          <div className="split">
            <div className="split-img">
              <img
                src="/images/projects-concrete-work.webp"
                alt="SANGHA BRO'S crew pouring a concrete slab with a pump truck — real job-site work across the GTA"
                width="1024" height="681" loading="lazy"
              />
            </div>
            <div className="grid cols-2" style={{ gap: 12 }}>
              {locations.map((l) => (
                <div className="card" key={l.slug} style={{ padding: 16 }}>
                  <h3 style={{ margin: 0, fontSize: "1.05rem" }}>
                    <Link href={`/locations/${l.slug}`}>{l.name}</Link>
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted)" }}>
                    {services.slice(0, 3).map((s, i) => (
                      <span key={s.slug}>
                        {i > 0 && " · "}
                        <Link href={`/locations/${l.slug}/${s.slug}`}>{s.name}</Link>
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <DarkServiceMap center={[43.68, -79.6]} zoom={9} height={380} />
            <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginTop: 8, marginBottom: 0 }}>
              Serving the GTA from 8 Huttonville Dr, Brampton — gold markers are
              the cities we build in every week.
            </p>
          </div>

          <h3 style={{ marginTop: 34 }}>Inside Brampton, we serve every neighbourhood</h3>
          <p style={{ color: "var(--muted)", maxWidth: 760 }}>
            Brampton is home — our crews are in these neighbourhoods weekly, and
            we know each area's housing stock, side-yard widths and permit
            history:
          </p>
          <div className="trustbar" style={{ marginTop: 10 }}>
            {BRAMPTON_HOODS.map((n) => <span key={n}>{n}</span>)}
          </div>
          </Reveal>
        </div>
      </section>

      <div className="wrap">
        <Reveal>
          <Faq faqs={p.faqs} heading="Common questions" />
        </Reveal>
      </div>
    </>
  );
}
