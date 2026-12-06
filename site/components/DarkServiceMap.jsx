"use client";
import { useEffect, useRef, useState } from "react";

const CITIES = [
  { name: "Brampton", lat: 43.7315, lng: -79.7624, hq: true },
  { name: "Mississauga", lat: 43.589, lng: -79.644 },
  { name: "Caledon", lat: 43.866, lng: -79.857 },
  { name: "Georgetown", lat: 43.649, lng: -79.903 },
  { name: "Milton", lat: 43.518, lng: -79.883 },
  { name: "Vaughan", lat: 43.837, lng: -79.498 },
  { name: "Etobicoke", lat: 43.652, lng: -79.565 },
  { name: "Toronto", lat: 43.653, lng: -79.383 },
];

export default function DarkServiceMap({ center = [43.7, -79.65], zoom = 9, height = 340, focus = null }) {
  const ref = useRef(null);
  const mapRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    function init() {
      if (cancelled || !ref.current || mapRef.current) return;
      const L = window.L;      const map = L.map(ref.current, {
        scrollWheelZoom: false,
        zoomControl: true,
      }).setView(center, zoom);
      mapRef.current = map;
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 16 }
      ).addTo(map);
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
        {
          attribution:
            'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics',
          maxZoom: 16,
        }
      ).addTo(map);
      for (const c of CITIES) {
        const isFocus = focus === c.name;
        L.circleMarker([c.lat, c.lng], {
          radius: c.hq ? 10 : isFocus ? 9 : 6,
          color: "#f0c94a",
          weight: c.hq || isFocus ? 3 : 2,
          fillColor: c.hq || isFocus ? "#f0c94a" : "#d4a92c",
          fillOpacity: c.hq || isFocus ? 1 : 0.8,
        }).addTo(map);
        L.tooltip({
          permanent: true,
          direction: "right",
          offset: [10, 0],
          className: c.hq ? "city-label hq" : "city-label",
          interactive: false,
        })
          .setLatLng([c.lat, c.lng])
          .setContent(c.hq ? `${c.name} (HQ)` : c.name)
          .addTo(map);
      }
    }

    // Lazy: only load Leaflet + tiles when the map nears the viewport
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        load();
      },
      { rootMargin: "300px" }
    );
    io.observe(el);

    function load() {
      if (window.L) {
        init();
        return;
      }
      if (!document.getElementById("leaflet-css")) {
        const css = document.createElement("link");
        css.id = "leaflet-css";
        css.rel = "stylesheet";
        css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(css);
      }
      const js = document.createElement("script");
      js.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      js.onload = init;
      js.onerror = () => setFailed(true);
      document.body.appendChild(js);
    }

    return () => {
      cancelled = true;
      io.disconnect();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [center, zoom, focus]);

  if (failed) {
    // Graceful fallback: plain OpenStreetMap embed
    const [lat, lng] = center;
    const span = 0.4;
    const bbox = `${lng - span},${lat - span / 1.6},${lng + span},${lat + span / 1.6}`;
    return (
      <iframe
        title="Service area map"
        src={`https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat}%2C${lng}`}
        style={{ width: "100%", height, border: "1px solid var(--line)", borderRadius: 12, display: "block" }}
        loading="lazy"
      />
    );
  }

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Dark map of the Greater Toronto Area with gold markers on Brampton HQ and the eight cities SANGHA BRO'S CONCRETE serves"
      style={{
        width: "100%",
        height,
        borderRadius: 12,
        border: "1px solid #2c2c31",
        background: "#0b0b0c",
        overflow: "hidden",
      }}
    />
  );
}
