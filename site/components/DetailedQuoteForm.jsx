"use client";
import { useId, useState } from "react";

const TIMELINES = ["ASAP", "1–3 Months", "Just Planning"];
const BUDGETS = ["Under $5,000", "$5,000 – $10,000", "$10,000 – $20,000", "$20,000+", "Not sure yet"];
const STEP_TITLES = ["Project Details", "Photos & Address", "Contact Info"];

export default function DetailedQuoteForm({ serviceKey, serviceName, dynamicFields = [] }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (!fd.get("consent")) {
      setError("Please check the consent box so we can contact you (CASL).");
      return;
    }
    fd.set("serviceKey", serviceKey);
    fd.set("serviceName", serviceName);
    setSending(true);
    try {
      const res = await fetch("/api/detailed-quote", { method: "POST", body: fd });
      if (!res.ok) throw new Error((await res.json()).error || "Send failed");
      window.location.href = "/thank-you?type=detailed";
    } catch (err) {
      setSending(false);
      setError(err.message);
    }
  }

  return (
    <div className="form-panel" id="detailed-quote">
      <div className="form-head">
        <h3>Detailed Project Quote — {serviceName}</h3>
        <p>Three quick steps · photos get you the most accurate number — we quote from pictures every day</p>
      </div>
      <div className="form-steps" aria-hidden="true">
        <span className={step >= 1 ? "on" : ""}></span>
        <span className={step >= 2 ? "on" : ""}></span>
        <span className={step >= 3 ? "on" : ""}></span>
      </div>
      <p className="step-title">Step {step} of 3 — {STEP_TITLES[step - 1]}</p>
      <form onSubmit={onSubmit} data-event="detailed_form_submit">
        {/* STEP 1 — Project details */}
        <fieldset style={{ display: step === 1 ? "block" : "none", border: 0 }}>
          <div className="form-grid">
            {dynamicFields.map((f) => (
              <div key={f.name} className="full">
                <label className="f" htmlFor={`dq-${uid}-${f.name}`}>{f.label}</label>
                {f.type === "select" ? (
                  <select id={`dq-${uid}-${f.name}`} name={f.name} defaultValue="">
                    <option value="" disabled>Select…</option>
                    {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : (
                  <input id={`dq-${uid}-${f.name}`} name={f.name} type="text" placeholder={f.placeholder || ""} />
                )}
              </div>
            ))}
            <div>
              <label className="f" htmlFor={`dq-${uid}-timeline`}>Preferred Timeline</label>
              <select id={`dq-${uid}-timeline`} name="timeline" defaultValue="">
                <option value="" disabled>Select…</option>
                {TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="f" htmlFor={`dq-${uid}-budget`}>Budget Range</label>
              <select id={`dq-${uid}-budget`} name="budget" defaultValue="">
                <option value="" disabled>Select…</option>
                {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
          </div>
          <div className="form-nav">
            <button type="button" className="btn btn-gold btn-block" onClick={() => setStep(2)}>
              Next: Photos & Address →
            </button>
          </div>
        </fieldset>

        {/* STEP 2 — Photos & address */}
        <fieldset style={{ display: step === 2 ? "block" : "none", border: 0 }}>
          <div className="form-grid">
            <div className="full">
              <label className="f" htmlFor={`dq-${uid}-address`}>Project Address *</label>
              <input id={`dq-${uid}-address`} name="address" type="text" required={step === 2} placeholder="Street, city — needed for zoning & permit checks" autoComplete="street-address" />
            </div>
            <div className="full">
              <label className="f" htmlFor={`dq-${uid}-photos`}>
                Upload up to 5 photos of your current foundation / wall / yard (JPG, PNG, WebP)
              </label>
              <input id={`dq-${uid}-photos`} name="photos" type="file" accept=".jpg,.jpeg,.png,.webp" multiple />
            </div>
          </div>
          <div className="form-nav">
            <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>← Back</button>
            <button type="button" className="btn btn-gold" style={{ flex: 1 }} onClick={() => setStep(3)}>
              Next: Contact Info →
            </button>
          </div>
        </fieldset>

        {/* STEP 3 — Contact */}
        <fieldset style={{ display: step === 3 ? "block" : "none", border: 0 }}>
          <div className="form-grid">
            <div>
              <label className="f" htmlFor={`dq-${uid}-name`}>Full Name *</label>
              <input id={`dq-${uid}-name`} name="name" type="text" required={step === 3} autoComplete="name" />
            </div>
            <div>
              <label className="f" htmlFor={`dq-${uid}-phone`}>Phone Number *</label>
              <input id={`dq-${uid}-phone`} name="phone" type="tel" required={step === 3} autoComplete="tel" />
            </div>
            <div className="full">
              <label className="f" htmlFor={`dq-${uid}-email`}>Email</label>
              <input id={`dq-${uid}-email`} name="email" type="email" autoComplete="email" />
            </div>
            <div className="full">
              <label className="f" htmlFor={`dq-${uid}-notes`}>Anything else we should know?</label>
              <textarea id={`dq-${uid}-notes`} name="message" placeholder="Access issues, tenants, deadlines…" />
            </div>
            <div className="full">
              <label className="consent" htmlFor={`dq-${uid}-consent`}>
                <input id={`dq-${uid}-consent`} type="checkbox" name="consent" value="yes" />
                <span>
                  I consent to SANGHA BRO'S CONCRETE INC. contacting me by phone,
                  email or SMS about my inquiry. I can withdraw consent anytime
                  (CASL). See our <a href="/privacy">Privacy Policy</a>.
                </span>
              </label>
            </div>
          </div>
          <div className="form-nav">
            <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>← Back</button>
            <button type="submit" className="btn btn-gold" style={{ flex: 1 }} disabled={sending}>
              {sending ? "Sending…" : "Get My Detailed Quote"}
            </button>
          </div>
        </fieldset>
        {error && <p className="form-error">{error}</p>}
      </form>
    </div>
  );
}
