"use client";
import { useId, useState } from "react";

const SERVICE_CARDS = [
  { name: "Side Entrance", img: "/images/service-basement-side-entrance-card.webp", alt: "Concrete steps for a basement side entrance" },
  { name: "Side Door", img: "/images/service-side-door-installation-card.webp", alt: "Steel side door on a house" },
  { name: "Enlargement of Windows", img: "/images/service-egress-windows-card.webp", alt: "Basement window well on a brick wall" },
  { name: "Concrete Slabs", img: "/images/service-concrete-slabs-card.webp", alt: "Workers pouring a concrete slab" },
  { name: "City Permits", img: "/images/service-city-permits-card.webp", alt: "Building permit blueprints" },
  { name: "Legal Basement Package", img: "/images/legal-basement-package-card.webp", alt: "Renovated legal basement apartment" },
];

export default function VisualQuoteForm() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  function pickService(name) {
    setService(name);
    setError("");
    setStep(2);
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (!fd.get("consent")) {
      setError("Please check the consent box so we can contact you (CASL).");
      return;
    }
    fd.set("service", service);
    setSending(true);
    try {
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      if (!res.ok) throw new Error((await res.json()).error || "Send failed");
      window.location.href = "/thank-you?type=master";
    } catch (err) {
      setSending(false);
      setError(err.message);
    }
  }

  return (
    <div className="form-panel vq">
      <div className="form-head">
        <h3>Get a Free Quote</h3>
        <p>
          {step === 1
            ? "Step 1 of 2 — pick your service (60 seconds total)"
            : `Step 2 of 2 — where do we send the quote? (${service})`}
        </p>
      </div>
      <div className="form-steps" aria-hidden="true">
        <span className="on"></span>
        <span className={step === 2 ? "on" : ""}></span>
      </div>

      {step === 1 && (
        <div className="vq-grid" role="listbox" aria-label="Choose a service">
          {SERVICE_CARDS.map((c) => (
            <button
              type="button"
              key={c.name}
              className={`vq-card ${service === c.name ? "selected" : ""}`}
              onClick={() => pickService(c.name)}
              aria-pressed={service === c.name}
            >
              <img src={c.img} alt={c.alt} loading="lazy" />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <form onSubmit={onSubmit} data-event="master_form_submit">
          <div className="form-grid">
            <div>
              <label className="f" htmlFor={`vq-${uid}-name`}>Full Name</label>
              <input id={`vq-${uid}-name`} name="name" type="text" required autoComplete="name" />
            </div>
            <div>
              <label className="f" htmlFor={`vq-${uid}-phone`}>Phone Number *</label>
              <input id={`vq-${uid}-phone`} name="phone" type="tel" required autoComplete="tel" />
            </div>
            <div className="full">
              <label className="f" htmlFor={`vq-${uid}-email`}>Email</label>
              <input id={`vq-${uid}-email`} name="email" type="email" autoComplete="email" />
            </div>
            <div className="full">
              <label className="f" htmlFor={`vq-${uid}-msg`}>Project details (optional)</label>
              <textarea id={`vq-${uid}-msg`} name="message" placeholder="City, basement type, timeline…" style={{ minHeight: 70 }} />
            </div>
            <div className="full">
              <label className="consent" htmlFor={`vq-${uid}-consent`}>
                <input id={`vq-${uid}-consent`} type="checkbox" name="consent" value="yes" />
                <span>
                  I consent to SANGHA BRO'S CONCRETE INC. contacting me about my
                  inquiry (CASL). <a href="/privacy">Privacy Policy</a>.
                </span>
              </label>
            </div>
          </div>
          <div className="form-nav">
            <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>← Back</button>
            <button className="btn btn-gold" style={{ flex: 1 }} type="submit" disabled={sending}>
              {sending ? "Sending…" : "Get My Free Quote"}
            </button>
          </div>
          {error && <p className="form-error">{error}</p>}
        </form>
      )}
    </div>
  );
}
