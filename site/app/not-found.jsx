import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section" style={{ maxWidth: 720, textAlign: "center" }}>
      <h1>404 — This page poured off-site.</h1>
      <p className="lead">The page you're after doesn't exist. These do:</p>
      <div className="grid cols-2" style={{ marginTop: 22, textAlign: "left" }}>
        <div className="card"><h3><Link href="/services/basement-side-entrance">Side Entrance</Link></h3></div>
        <div className="card"><h3><Link href="/services/egress-windows">Egress Windows</Link></h3></div>
        <div className="card"><h3><Link href="/services/concrete-slabs">Concrete Slabs</Link></h3></div>
        <div className="card"><h3><Link href="/legal-basement-package">Legal Basement Package</Link></h3></div>
      </div>
      <div className="hero-ctas" style={{ justifyContent: "center", marginTop: 24 }}>
        <Link className="btn btn-gold" href="/">Back to Home</Link>
        <Link className="btn btn-outline" href="/contact">Get a Free Quote</Link>
      </div>
    </div>
  );
}
