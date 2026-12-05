"use client";
import { useId, useState } from "react";

export default function MasterQuoteForm({
  services,
  heading = "Free Estimate",
  subline = "Booked in 30 seconds · we respond within one business day",
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (!fd.get("consent")) {
      setError("Please check the consent box so we can contact you (CASL).");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      if (!res.ok) throw new Error((await res.json()).error || "Send failed");
      window.location.href = "/thank-you?type=master";
    } catch (err) {
      setStatus(null);
      setError(err.message);
    }
  }

  return (
    <div className="form-panel">
      <div className="form-head">
        <h3>{heading}</h3>
        <p>{subline}</p>
      </div>
      <form onSubmit={onSubmit} data-event="master_form_submit">
        <div className="form-grid">
          <div>
            <label className="f" htmlFor={`mq-${uid}-name`}>Full Name</label>
            <input id={`mq-${uid}-name`} name="name" type="text" required autoComplete="name" />
          </div>
          <div>
            <label className="f" htmlFor={`mq-${uid}-phone`}>Phone Number *</label>
            <input id={`mq-${uid}-phone`} name="phone" type="tel" required autoComplete="tel" />
          </div>
          <div>
            <label className="f" htmlFor={`mq-${uid}-email`}>Email</label>
            <input id={`mq-${uid}-email`} name="email" type="email" autoComplete="email" />
          </div>
          <div>
            <label className="f" htmlFor={`mq-${uid}-service`}>Service Needed</label>
            <select id={`mq-${uid}-service`} name="service" defaultValue="">
              <option value="" disabled>Select a service…</option>
              {services.map((s) => (
                <option key={s.slug} value={s.name}>{s.name}</option>
              ))}
              <option value="Legal Basement Package">Legal Basement Package</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="full">
            <label className="f" htmlFor={`mq-${uid}-msg`}>Brief Message</label>
            <textarea id={`mq-${uid}-msg`} name="message" placeholder="Tell us about your project — city, basement type, timeline…" />
          </div>
          <div className="full">
            <label className="consent" htmlFor={`mq-${uid}-consent`}>
              <input id={`mq-${uid}-consent`} type="checkbox" name="consent" value="yes" />
              <span>
                I consent to SANGHA BRO'S CONCRETE INC. contacting me by phone,
                email or SMS about my inquiry. I can withdraw consent anytime
                (CASL). See our <a href="/privacy">Privacy Policy</a>.
              </span>
            </label>
          </div>
        </div>
        <div className="form-nav">
          <button className="btn btn-gold btn-block" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Request My Free Estimate"}
          </button>
        </div>
        {error && <p className="form-error">{error}</p>}
      </form>
    </div>
  );
}
