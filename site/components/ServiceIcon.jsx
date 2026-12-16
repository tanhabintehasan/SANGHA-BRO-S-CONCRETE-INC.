// Gold icon chips for service cards — custom inline SVGs, brand-styled.
export default function ServiceIcon({ name }) {
  const icons = {
    stairs: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square">
        <path d="M3 20h4v-4h4v-4h4V8h4V4" /><path d="M3 20v-16" opacity="0.35" />
      </svg>
    ),
    door: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="5" y="3" width="14" height="18" rx="1" /><circle cx="15.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
    window: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="4" y="4" width="16" height="16" rx="1" /><path d="M12 4v16M4 12h16" />
      </svg>
    ),
    slab: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M3 9h18M3 9l2-4h14l2 4M3 9v11h18V9" /><path d="M8 14h8" opacity="0.5" />
      </svg>
    ),
    permit: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M6 3h9l5 5v13H6z" /><path d="M15 3v5h5" /><path d="M9 13l2 2 4-4" />
      </svg>
    ),
    bundle: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M12 2l9 5v10l-9 5-9-5V7z" /><path d="M12 12l9-5M12 12v10M12 12L3 7" />
      </svg>
    ),
  };
  return (
    <span className="svc-icon" aria-hidden="true">
      {icons[name] || icons.slab}
    </span>
  );
}
