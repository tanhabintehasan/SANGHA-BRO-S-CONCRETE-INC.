"use client";
import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem("sbc_consent")) setShow(true);
  }, []);
  function choose(v) {
    localStorage.setItem("sbc_consent", v);
    setShow(false);
    if (v === "accept" && typeof window !== "undefined" && window.loadAnalytics) {
      window.loadAnalytics();
    }
  }
  if (!show) return null;
  return (
    <div className="cookie" role="dialog" aria-label="Cookie consent">
      <strong style={{ color: "#fff" }}>Cookies & analytics</strong>
      <p style={{ margin: "6px 0 0", fontSize: "0.85rem" }}>
        We use Google Analytics (with your consent) to improve this site. No data
        is sold, ever. See our <a href="/privacy">Privacy Policy</a>.
      </p>
      <div className="cookie-btns">
        <button className="btn btn-gold" onClick={() => choose("accept")}>Accept</button>
        <button className="btn btn-outline" onClick={() => choose("decline")}>Decline</button>
      </div>
    </div>
  );
}
