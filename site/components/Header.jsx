"use client";
import { useState } from "react";

export default function Header({ settings, services, locations }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        Free estimates across Brampton &amp; the GTA — call{" "}
        <a href={`tel:${settings.phoneHref}`}>{settings.phone}</a> · Mon–Sat, 7am–7pm
      </div>
      <header className="site">
        <div className="header-inner">
          <a href="/" className="logo" aria-label="SANGHA BRO'S CONCRETE INC. — home">
            <img src="/images/logo.svg" alt="SANGHA BRO'S CONCRETE INC." width="190" height="51" />
          </a>
          <nav className="main" aria-label="Main">
            <div className="dropdown">
              <button className="dropbtn" type="button">Services ▾</button>
              <div className="dropdown-menu">
                <a href="/services"><strong>All Services</strong></a>
                {services.map((s) => (
                  <a key={s.slug} href={`/services/${s.slug}`}>{s.name}</a>
                ))}
                <a href="/legal-basement-package"><strong>Legal Basement Package</strong></a>
              </div>
            </div>
            <div className="dropdown">
              <button className="dropbtn" type="button">Areas ▾</button>
              <div className="dropdown-menu">
                <a href="/locations"><strong>All Areas</strong></a>
                {locations.map((l) => (
                  <a key={l.slug} href={`/locations/${l.slug}`}>{l.name}</a>
                ))}
              </div>
            </div>
            <a href="/projects">Projects</a>
            <a href="/blog">Blog</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </nav>
          <div className="header-cta">
            <a className="btn btn-gold" href="/quote">Get Free Quote</a>
            <button
              className="hamburger"
              aria-label="Open menu"
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>
          </div>
        </div>
        {open && (
          <div className="mobile-nav">
            {services.map((s) => (
              <a key={s.slug} href={`/services/${s.slug}`} onClick={() => setOpen(false)}>{s.name}</a>
            ))}
            <a href="/legal-basement-package" onClick={() => setOpen(false)}><strong>Legal Basement Package</strong></a>
            {locations.map((l) => (
              <a key={l.slug} href={`/locations/${l.slug}`} onClick={() => setOpen(false)}>{l.name}</a>
            ))}
            <a href="/projects" onClick={() => setOpen(false)}>Projects</a>
            <a href="/blog" onClick={() => setOpen(false)}>Blog</a>
            <a href="/about" onClick={() => setOpen(false)}>About</a>
            <a href="/contact" onClick={() => setOpen(false)}>Contact</a>
          </div>
        )}
      </header>
    </>
  );
}
