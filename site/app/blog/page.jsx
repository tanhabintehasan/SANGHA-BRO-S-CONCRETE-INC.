import Link from "next/link";
import { listBlogPosts } from "@/lib/content.js";
import { breadcrumbSchema } from "@/lib/schema.js";
import JsonLd from "@/components/JsonLd.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";

export const revalidate = 60;

function blogImage(slug) {
  const map = {
    "basement-side-entrance-cost-ontario": "/images/service-basement-side-entrance-card.webp",
    "egress-window-cost-ontario": "/images/service-egress-windows-card.webp",
    "legal-basement-requirements-brampton-2026": "/images/legal-basement-package-card.webp",
    "concrete-slab-cost-ontario": "/images/blog-concrete-cost-card.webp",
    "brampton-two-unit-registration-step-by-step": "/images/service-city-permits-card.webp",
    "window-well-drainage-weeping-tile": "/images/service-egress-windows-card.webp",
    "second-unit-renovation-program-20000-loan": "/images/legal-basement-package-card.webp",
    "finished-vs-unfinished-basement-side-entrance": "/images/service-basement-side-entrance-card.webp",
  };
  return map[slug] || "/images/projects-concrete-work-card.webp";
}

export const metadata = {
  title: "Concrete & Legal Basement Guides for Brampton Homeowners",
  description:
    "Real 2026 costs, OBC rules and Brampton permit processes — side entrances, egress windows, slabs and legal second units, written by the crew that builds them.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndex() {
  const posts = await listBlogPosts();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }])} />
      <div className="wrap section">
        <Breadcrumbs items={[{ name: "Blog" }]} />
        <h1>Guides written by the crew, not a content farm</h1>
        <p className="lead" style={{ fontSize: "1.08rem" }}>
          Real Brampton costs, OBC numbers and permit processes — from the
          family that actually cuts and pours this work every week.
        </p>
        <div className="grid cols-2" style={{ marginTop: 26 }}>
          {posts.map((p) => {
            const slug = p.slug.replace("blog/", "");
            return (
              <div className="card" key={p.slug}>
                <div className="card-img">
                  <img src={blogImage(slug)} alt={`${p.h1} — SANGHA BRO'S CONCRETE INC. guide`} width="800" height="450" loading="lazy" />
                </div>
                <h3><Link href={`/blog/${slug}`}>{p.h1}</Link></h3>
                <p style={{ color: "var(--muted)", margin: 0 }}>{p.intro}</p>
                <Link className="card-link" href={`/blog/${slug}`}>Read the guide →</Link>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
