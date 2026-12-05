export default function OsmMap({ lat, lng, span = 0.06, title, height = 220 }) {
  const bbox = `${lng - span},${lat - span / 1.6},${lng + span},${lat + span / 1.6}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat}%2C${lng}`;
  return (
    <iframe
      title={title}
      src={src}
      style={{ width: "100%", height, border: "1px solid var(--line)", borderRadius: 12, display: "block" }}
      loading="lazy"
    />
  );
}
