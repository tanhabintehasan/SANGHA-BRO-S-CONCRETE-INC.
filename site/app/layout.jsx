import "./globals.css";
import Header from "@/components/Header.jsx";
import Footer from "@/components/Footer.jsx";
import WhatsAppFloat from "@/components/WhatsAppFloat.jsx";
import MobileStickyBar from "@/components/MobileStickyBar.jsx";
import CookieBanner from "@/components/CookieBanner.jsx";
import JsonLd from "@/components/JsonLd.jsx";
import { getSettings, listServices, listLocations, phoneHref, waLink } from "@/lib/content.js";
import { orgSchema } from "@/lib/schema.js";

export const revalidate = 60;

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://www.sanghabrosconcrete.com"),
  title: {
    default: "SANGHA BRO'S CONCRETE INC. | Brampton Concrete Contractor",
    template: "%s | SANGHA BRO'S CONCRETE INC.",
  },
  verification: {
    google: "vyE6TZ8J2PBHweWQqUgEIEbF7o7pEG1p89cqyXf4TSI",
  },
  icons: {
    icon: "/images/icon.svg",
    apple: "/images/icon.svg",
  },
  openGraph: {
    siteName: "SANGHA BRO'S CONCRETE INC.",
    images: [{ url: "/images/logo.svg", width: 300, height: 80, alt: "SANGHA BRO'S CONCRETE INC. — Brampton concrete contractor" }],
  },
};

function AnalyticsLoader() {
  const gaId = process.env.NEXT_PUBLIC_GA4_ID || "";
  if (!gaId) return null;
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          window.loadAnalytics = function() {
            if (window.__gaLoaded) return; window.__gaLoaded = true;
            var s = document.createElement('script');
            s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=${gaId}';
            document.head.appendChild(s);
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){ dataLayer.push(arguments); };
            gtag('js', new Date()); gtag('config', '${gaId}');
          };
          if (localStorage.getItem('sbc_consent') === 'accept') window.loadAnalytics();
          document.addEventListener('click', function(e) {
            var t = e.target.closest('[data-event]');
            if (t && window.gtag) gtag('event', t.getAttribute('data-event'));
          });
        `,
      }}
    />
  );
}

export default async function RootLayout({ children }) {
  const settings = await getSettings();
  const services = await listServices();
  const locations = await listLocations();
  const s = { ...settings, phoneHref: phoneHref(settings.phone) };
  const wa = await waLink();
  const org = await orgSchema();

  return (
    <html lang="en-CA">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <JsonLd data={org} />
        <AnalyticsLoader />
        <Header settings={s} services={services} locations={locations} />
        <main>{children}</main>
        <Footer settings={s} services={services} locations={locations} waHref={wa} />
        <WhatsAppFloat href={wa} />
        <MobileStickyBar phoneHref={s.phoneHref} waHref={wa} />
        <CookieBanner />
      </body>
    </html>
  );
}
