export default function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      {items.map((it, i) =>
        it.href ? (
          <span key={i}><a href={it.href}>{it.name}</a></span>
        ) : (
          <span key={i}>{it.name}</span>
        )
      )}
    </nav>
  );
}
