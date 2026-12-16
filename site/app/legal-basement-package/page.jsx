import { getPage, getSettings, phoneHref, waLink } from "@/lib/content.js";
import { faqSchema, breadcrumbSchema, serviceSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Faq from "@/components/Faq.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";
import DetailedQuoteForm from "@/components/DetailedQuoteForm.jsx";

export const revalidate = 60;

export async function generateMetadata() {
  const p = await getPage("legal-basement-package");
  return { title: p.title, description: p.meta, alternates: { canonical: "/legal-basement-package" } };
}

const BUNDLE_FORM_FIELDS = [
  { name: "basementStatus", label: "Basement status", type: "select", options: ["Unfinished", "Finished", "Partially finished"] },
  { name: "hasExistingUnit", label: "Is there an existing (unregistered) basement apartment?", type: "select", options: ["Yes — needs legalizing", "No — building new", "Not sure"] },
  { name: "bedrooms", label: "Planned bedrooms in the unit", type: "select", options: ["1", "2", "3+"] },
  { name: "heardOfLoan", label: "Interested in Peel's $20,000 forgivable loan?", type: "select", options: ["Yes — tell me more", "No", "Already applied"] },
];

export default async function BundlePage() {
  const p = await getPage("legal-basement-package");
  const settings = await getSettings();
  const wa = await waLink();

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: "Legal Basement Package", data: { h1: p.h1 } }, "/legal-basement-package"),
          faqSchema(p.faqs),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Legal Basement Package", href: "/legal-basement-package" },
          ]),
        ]}
      />
      <div className="wrap section">
        <Breadcrumbs items={[{ name: "Legal Basement Package" }]} />
        <div className="hero-grid" style={{ marginBottom: 10 }}>
          <div>
            <h1>{p.h1}</h1>
            <p className="lead">{p.intro}</p>
            <div className="hero-ctas">
              <a className="btn btn-gold" href="#detailed-quote">Get a Package Quote</a>
              <a className="btn btn-outline" href={`tel:${phoneHref(settings.phone)}`} data-event="call_click">
                Call {settings.phone}
              </a>
            </div>
            <div className="trustbar">
              <span>✓ One Crew</span>
              <span>✓ One Permit Track</span>
              <span>✓ Registration Filed</span>
            </div>
          </div>
          <div>
            <img
              src="/images/legal-basement-package.webp"
              alt="Renovated legal basement apartment interior — the result of the SANGHA BRO'S legal basement package in Brampton"
              width="1024" height="747" fetchPriority="high"
            />
          </div>
        </div>

        <h2>What the bundle includes</h2>
        <img
          src="/images/legal-basement-package-diagram.svg"
          alt="Diagram: side entrance, egress window, concrete slab and permits combined into one legal second unit"
          width="800" height="600" loading="lazy"
          style={{ borderRadius: 12, border: "1px solid var(--line)", margin: "6px 0 22px" }}
        />
        <div className="grid cols-2">
          <div className="card">
            <h3>1 · Side Entrance</h3>
            <p style={{ color: "var(--muted)", margin: 0 }}>
              Excavation, foundation cut with steel lintel, poured concrete
              stairs, waterproofing and a drained landing — the separate
              entrance the City requires.
            </p>
          </div>
          <div className="card">
            <h3>2 · Egress Windows</h3>
            <p style={{ color: "var(--muted)", margin: 0 }}>
              Every bedroom gets a 0.35 m² clear-opening egress window with a
              drained window well — cut, lintelled and inspected.
            </p>
          </div>
          <div className="card">
            <h3>3 · Concrete Slab</h3>
            <p style={{ color: "var(--muted)", margin: 0 }}>
              Breakout and repour where ceiling height or condition demands it —
              vapour barrier, mesh, 32 MPa concrete, ready for finishes.
            </p>
          </div>
          <div className="card">
            <h3>4 · Permits & Registration</h3>
            <p style={{ color: "var(--muted)", margin: 0 }}>
              One BCIN-stamped drawing set, one permit track, every inspection
              booked, and the Two-Unit Dwelling Registration filed at the end.
            </p>
          </div>
        </div>

        <BundleSections />

        <section>
          <h2>Where piecemeal second-unit projects actually break</h2>
          <p>
            We've been called in to rescue enough stalled legalizations to know
            exactly where they break. The window installer cuts openings before
            the drawings are approved — the examiner rejects the lintel detail
            and the cut has to be documented after the fact. The excavation
            crew digs the stairwell without the drain tie-in because "the
            plumber does that" — except nobody hired a plumber. The designer
            delivers drawings for a house that doesn't match the survey. Each
            trade did their piece; nobody owned the system. A legal second unit
            passes or fails as one system — entrance, egress, slab, fire
            separation, registration — and it needs one accountable owner.
          </p>
          <div className="statband">
            <div className="sb"><b>$19–24K</b><span>typical annual rent, Brampton registered unit</span></div>
            <div className="sb"><b>$20K</b><span>Peel forgivable loan available</span></div>
            <div className="sb"><b>1</b><span>contract, crew and permit track</span></div>
            <div className="sb"><b>3–5</b><span>months, drawings to registration</span></div>
          </div>
          <p>
            That owner is us: the same family crew that draws your permit set is
            the crew standing in the excavation when the inspector arrives.
          </p>
        </section>

        <Faq faqs={p.faqs} heading="Legal basement package FAQs" />

        <DetailedQuoteForm
          serviceKey="bundle"
          serviceName="Legal Basement Package"
          dynamicFields={BUNDLE_FORM_FIELDS}
        />

        <div className="codebox" style={{ marginTop: 30 }}>
          <h3>One call starts it</h3>
          <p>
            Call <a href={`tel:${phoneHref(settings.phone)}`}>{settings.phone}</a> or{" "}
            <a href={wa} target="_blank" rel="noopener" data-event="whatsapp_click">WhatsApp us 3 photos</a>{" "}
            of your basement and side yard. We'll tell you on the first call
            whether your home is a candidate.
          </p>
        </div>
      </div>
    </>
  );
}

// Sections for the bundle page are stored in the seed pages record as part of
// the page data; render them from the seed via getPage's extended fields.
import { SEED_PAGES } from "@/lib/seed/pages.js";
function BundleSections() {
  const seed = SEED_PAGES.find((x) => x.slug === "legal-basement-package");
  if (!seed) return null;
  return (
    <>
      {seed.sections?.map((sec, i) => (
        <section key={i}>
          <h2>{sec.h2}</h2>
          <div dangerouslySetInnerHTML={{ __html: sec.html }} />
        </section>
      ))}
      {seed.bundleTable && (
        <>
          <h2>{seed.bundleTable.title}</h2>
          <table>
            <tbody>
              {seed.bundleTable.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) =>
                    i === 0 ? <th key={j}>{c}</th> : <td key={j}>{j === 0 ? <strong>{c}</strong> : c}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </>
  );
}
