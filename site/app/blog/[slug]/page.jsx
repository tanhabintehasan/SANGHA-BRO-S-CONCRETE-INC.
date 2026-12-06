import { notFound } from "next/navigation";
import Link from "next/link";
import { getPage, listBlogPosts, getSettings, phoneHref } from "@/lib/content.js";
import { articleSchema, faqSchema, breadcrumbSchema } from "@/lib/schema.js";
import { SEED_BLOG } from "@/lib/seed/blog.js";
import JsonLd from "@/components/JsonLd.jsx";
import Faq from "@/components/Faq.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";

export const revalidate = 60;

function blogImage(slug) {
  const map = {
    "basement-side-entrance-cost-ontario": "/images/service-basement-side-entrance.webp",
    "egress-window-cost-ontario": "/images/service-egress-windows.webp",
    "legal-basement-requirements-brampton-2026": "/images/legal-basement-package.webp",
    "concrete-slab-cost-ontario": "/images/blog-concrete-cost.webp",
    "brampton-two-unit-registration-step-by-step": "/images/service-city-permits.webp",
    "window-well-drainage-weeping-tile": "/images/service-egress-windows.webp",
    "second-unit-renovation-program-20000-loan": "/images/legal-basement-package.webp",
    "finished-vs-unfinished-basement-side-entrance": "/images/service-basement-side-entrance.webp",
  };
  return map[slug] || "/images/projects-concrete-work.webp";
}

export async function generateStaticParams() {
  return (await listBlogPosts()).map((p) => ({ slug: p.slug.replace("blog/", "") }));
}

export async function generateMetadata({ params }) {
  const p = await getPage(`blog/${params.slug}`);
  if (!p) return {};
  return { title: p.title, description: p.meta, alternates: { canonical: `/blog/${params.slug}` } };
}

export default async function BlogPost({ params }) {
  const p = await getPage(`blog/${params.slug}`);
  if (!p) notFound();
  const settings = await getSettings();
  const seed = SEED_BLOG.find((b) => b.slug === params.slug);

  return (
    <>
      <JsonLd
        data={[
          await articleSchema(p, `/blog/${params.slug}`),
          faqSchema(p.faqs),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: p.h1, href: `/blog/${params.slug}` },
          ]),
        ]}
      />
      <div className="wrap section" style={{ maxWidth: 820 }}>
        <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: p.h1 }]} />
        <h1>{p.h1}</h1>
        <img
          src={blogImage(params.slug)}
          alt={`${p.h1} — illustrated guide by SANGHA BRO'S CONCRETE INC., Brampton`}
          width="800" height="450"
          style={{ borderRadius: 12, border: "1px solid var(--line)", margin: "6px 0 22px" }}
        />
        <div className="codebox" style={{ margin: "10px 0 26px" }}>
          <p style={{ margin: 0, fontSize: "0.9rem" }}>
            Written by the SANGHA BRO'S CONCRETE INC. team — a Punjabi-speaking
            family crew building side entrances, egress windows and slabs across
            Brampton & the GTA from our HQ at 8 Huttonville Dr, Brampton.
          </p>
        </div>
        <div dangerouslySetInnerHTML={{ __html: p.body }} />
        <Faq faqs={p.faqs} heading="Quick answers" />
        <div className="codebox">
          <h3>Get a real number for your house</h3>
          <p>
            Call <a href={`tel:${phoneHref(settings.phone)}`}>{settings.phone}</a> or{" "}
            {seed?.relatedService ? (
              <Link href={seed.relatedService}>see the full service details</Link>
            ) : (
              <Link href="/contact">request a free estimate</Link>
            )}
            . Free site visits across Brampton & the GTA.
          </p>
        </div>
      </div>
    </>
  );
}
