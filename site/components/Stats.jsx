"use client";
import { useEffect, useRef, useState } from "react";

function CountUp({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const isNumeric = /^\d+$/.test(value);

  useEffect(() => {
    if (!isNumeric) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const target = parseInt(value, 10);
        const t0 = performance.now();
        const dur = 900;
        function tick(t) {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(String(Math.round(target * eased)));
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, isNumeric]);

  return <span ref={ref} className="n">{isNumeric ? display : value}</span>;
}

export default function Stats({ stats }) {
  return (
    <div className="stats">
      {stats.map(([n, t]) => {
        const match = n.match(/^(\d+)(.*)$/);
        return (
          <div className="stat" key={t}>
            {match ? (
              <span className="n-wrap">
                <CountUp value={match[1]} />
                <span className="n suffix">{match[2]}</span>
              </span>
            ) : (
              <span className="n">{n}</span>
            )}
            <div className="t">{t}</div>
          </div>
        );
      })}
    </div>
  );
}
