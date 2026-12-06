import { getPage, listServices, listLocations } from "@/lib/content.js";
import { breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";

export const revalidate = 60;

function projectImage(caption) {
  const c = caption.toLowerCase();
  if (c.includes("egress") || c.includes("window")) return "/images/service-egress-windows-card.webp";
  if (c.includes("slab") || c.includes("pad") || c.includes("garage")) return "/images/service-concrete-slabs-card.webp";
  if (c.includes("door")) return "/images/service-side-door-installation-card.webp";
  if (c.includes("package") || c.includes("legal")) return "/images/legal-basement-package-card.webp";
  return "/images/service-basement-side-entrance-card.webp";
}

export async function generateMetadata() {
  const p = await getPage("projects");
  return { title: p.title, description: p.meta, alternates: { canonical: "/projects" } };
}

export default async function ProjectsPage() {
  const p = await getPage("projects");
  const services = await listServices();
  const locations = await listLocations();

  const items = [];
  for (const l of locations) {
    for (const proj of l.data.projects || []) {
      items.push({ caption: proj.caption, location: l.name });
    }
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Projects", href: "/projects" }])} />
      <div className="wrap section">
        <Breadcrumbs items={[{ name: "Projects" }]} />
        <h1>{p.h1}</h1>
        <p className="lead">{p.intro}</p>

        <h2>Browse by service</h2>
        <div className="trustbar">
          {services.map((s) => (
            <a key={s.slug} href={`/services/${s.slug}`}><span>{s.name}</span></a>
          ))}
        </div>

        <div className="gallery" style={{ marginTop: 26 }}>
          {items.map((it, i) => (
            <figure className="g-item" key={i}>
              <img src={projectImage(it.caption)} alt={`${it.caption} — SANGHA BRO'S CONCRETE INC. project, ${it.location}`} width="800" height="600" loading="lazy" />
              <figcaption>{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}
