import { getPage } from "@/lib/content.js";
import Breadcrumbs from "@/components/Breadcrumbs.jsx";

export const revalidate = 60;

export async function generateMetadata() {
  const p = await getPage("privacy");
  return { title: p.title, description: p.meta, alternates: { canonical: "/privacy" } };
}

export default async function PrivacyPage() {
  const p = await getPage("privacy");
  return (
    <div className="wrap section" style={{ maxWidth: 820 }}>
      <Breadcrumbs items={[{ name: "Privacy & CASL" }]} />
      <h1>{p.h1}</h1>
      <div dangerouslySetInnerHTML={{ __html: p.body }} />
    </div>
  );
}
