import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getPage, listPublishedBlogPosts, getSettings, phoneHref,
  getBlogImage, getBlogImageAlt, getBlogDateMap, isBlogPublished,
} from "@/lib/content.js";
import { articleSchema, faqSchema, breadcrumbSchema } from "@/lib/schema.js";
import { SEED_BLOG } from "@/lib/seed/blog.js";
import { ALL_BLOG30 } from "@/lib/seed/index.js";
import { BLOG_FIELD_NOTES } from "@/lib/seed/blogNotes.js";
import { BLOG_IMAGES2 } from "@/lib/seed/blogImages2.js";
import JsonLd from "@/components/JsonLd.jsx";
import Faq from "@/components/Faq.jsx";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";

export const revalidate = 60;

function blogImage(slug) {
  const img = getBlogImage(slug);
  if (img) return img;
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

function fmtDate(d) {
  if (!d) return null;
  return new Date(d + "T12:00:00").toLocaleDateString("en-CA", {
    year: "numeric", month: "long", day: "numeric",
  });
}

export async function generateStaticParams() {
  return (await listPublishedBlogPosts()).map((p) => ({ slug: p.slug.replace("blog/", "") }));
}

export async function generateMetadata({ params }) {
  const p = await getPage(`blog/${params.slug}`);
  if (!p || !isBlogPublished(params.slug)) return {};
  return { title: p.title, description: p.meta, alternates: { canonical: `/blog/${params.slug}` } };
}

export default async function BlogPost({ params }) {
  const p = await getPage(`blog/${params.slug}`);
  if (!p || !isBlogPublished(params.slug)) notFound();
  const settings = await getSettings();
  const seed =
    SEED_BLOG.find((b) => b.slug === params.slug) ||
    ALL_BLOG30.find((b) => b.slug === params.slug);
  const pubDate = fmtDate(getBlogDateMap()[params.slug]);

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
        {pubDate && (
          <p style={{ fontSize: "0.85rem", color: "var(--gold-dark)", fontWeight: 700, margin: "-8px 0 12px" }}>
            Published {pubDate}
          </p>
        )}
        <img
          src={blogImage(params.slug)}
          alt={getBlogImageAlt(params.slug) || `${p.h1} — illustrated guide by SANGHA BRO'S CONCRETE INC., Brampton`}
          width="1024" height="600"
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
        {BLOG_FIELD_NOTES[params.slug] && (
          <div className="fieldnote">
            <p>{BLOG_FIELD_NOTES[params.slug]}</p>
          </div>
        )}
        {BLOG_IMAGES2[params.slug] && (
          <figure style={{ margin: "26px 0" }}>
            <img
              src={`/images/${BLOG_IMAGES2[params.slug].src}.webp`}
              alt={BLOG_IMAGES2[params.slug].alt}
              width="1024" height="683" loading="lazy"
              style={{ borderRadius: 12, border: "1px solid var(--line)" }}
            />
            <figcaption style={{ fontSize: "0.82rem", color: "var(--muted)", marginTop: 8 }}>
              {BLOG_IMAGES2[params.slug].alt}
            </figcaption>
          </figure>
        )}
        <Faq faqs={p.faqs} heading="Quick answers" />
        <div className="codebox">
          <h3>Get a real number for your house</h3>
          <p>
            Call <a href={`tel:${phoneHref(settings.phone)}`}>{settings.phone}</a> or{" "}
            {seed?.relatedService ? (
              <Link href={seed.relatedService}>see the full service details</Link>
            ) : (
              <Link href="/quote">request a free estimate</Link>
            )}
            . Free site visits across Brampton & the GTA.
          </p>
        </div>
      </div>
    </>
  );
}
