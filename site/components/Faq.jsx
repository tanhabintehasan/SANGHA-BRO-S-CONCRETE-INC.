export default function Faq({ faqs, heading = "Frequently asked questions" }) {
  if (!faqs || !faqs.length) return null;
  return (
    <section className="section" aria-label={heading}>
      <h2>{heading}</h2>
      {faqs.map((f, i) => (
        <details className="faq" key={i}>
          <summary>{f.q}</summary>
          <div className="faq-a"><p>{f.a}</p></div>
        </details>
      ))}
    </section>
  );
}
