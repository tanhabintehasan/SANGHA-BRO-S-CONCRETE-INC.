export const revalidate = 3600;

export function GET() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "https://www.sanghabrosconcrete.com";
  const body = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api
Disallow: /thank-you

Sitemap: ${base}/sitemap.xml
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
