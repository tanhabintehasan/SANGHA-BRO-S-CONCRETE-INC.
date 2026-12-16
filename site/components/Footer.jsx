export default function Footer({ settings, services, locations, waHref }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <img src="/images/logo-dark.svg" alt="SANGHA BRO'S CONCRETE INC." width="200" height="53" style={{ marginBottom: 14 }} />
            <h3 className="sr-only" style={{ position: "absolute", left: -9999 }}>{settings.business_name}</h3>
            <p className="nap">
              {settings.street}<br />
              {settings.city}, {settings.province} {settings.postal}<br />
              <a href={`tel:${settings.phoneHref}`}>{settings.phone}</a><br />
              <a href={`mailto:${settings.email}`}>{settings.email}</a><br />
              {settings.hours}
            </p>
            <p style={{ marginTop: 10 }}>WSIB-insured · Free estimates · Punjabi-speaking family team</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><a href={`/services/${s.slug}`}>{s.name}</a></li>
              ))}
              <li><a href="/legal-basement-package">Legal Basement Package</a></li>
            </ul>
          </div>
          <div>
            <h3>Service Areas</h3>
            <ul>
              {locations.map((l) => (
                <li key={l.slug}><a href={`/locations/${l.slug}`}>{l.name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Free Estimate</h3>
            <div className="footer-cta-card">
              <p style={{ margin: "0 0 12px", color: "#f0e9d8" }}>
                Booked in 30 seconds — we respond within one business day.
              </p>
              <p style={{ margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                <a className="btn btn-gold btn-block" href="/quote">Get My Free Estimate</a>
                <a href={`tel:${settings.phoneHref}`} style={{ textAlign: "center", fontWeight: 700 }}>
                  or call {settings.phone}
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="footer-map" style={{ marginTop: 36 }}>
          <h3>Visit our Brampton headquarters</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 24, alignItems: "center" }} className="footer-map-grid">
            <p className="nap" style={{ margin: 0 }}>
              <strong style={{ color: "#f0e9d8" }}>{settings.business_name}</strong><br />
              {settings.street}<br />
              {settings.city}, {settings.province} {settings.postal}<br />
              <a href={`tel:${settings.phoneHref}`}>{settings.phone}</a> · {settings.hours}<br />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${settings.street}, ${settings.city}, ${settings.province} ${settings.postal}`)}`}
                target="_blank" rel="noopener"
              >
                Get directions →
              </a>
            </p>
            <iframe
              title={`Map — ${settings.business_name}, ${settings.street}, ${settings.city}`}
              src="https://www.openstreetmap.org/export/embed.html?bbox=-79.7924%2C43.7215%2C-79.7324%2C43.7415&layer=mapnik&marker=43.7315%2C-79.7624"
              style={{ width: "100%", height: 220, border: "1px solid #333", borderRadius: 12 }}
              loading="lazy"
            />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {settings.business_name} · Brampton, ON</span>
          <span>
            <a href="/privacy">Privacy & CASL</a> · <a href="/llm.txt">llm.txt</a> · <a href="/sitemap.xml">Sitemap</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
