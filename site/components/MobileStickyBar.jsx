export default function MobileStickyBar({ phoneHref, waHref }) {
  return (
    <div className="mobile-bar">
      <a href={`tel:${phoneHref}`} data-event="call_click">
        <span>📞</span>Call
      </a>
      <a href={waHref} target="_blank" rel="noopener" className="wa" data-event="whatsapp_click">
        <span>💬</span>WhatsApp
      </a>
      <a href="/quote" className="quote">
        <span>★</span>Get Quote
      </a>
    </div>
  );
}
