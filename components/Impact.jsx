"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import Section from "./Section";
import { stats } from "./content";

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || value == null) return;
    const c = animate(0, value, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);

  return <span ref={ref}>{value == null ? "—" : n.toLocaleString()}</span>;
}

export default function Impact() {
  return (
    <Section id="impact" title="Our impact, measured honestly.">
      <dl className="grid grid-cols-2 border-y border-white/10 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`py-10 pr-6 md:py-16 ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""} ${i % 2 ? "border-l border-white/10 pl-6 lg:pl-8" : ""}`}>
            <dd className="font-display text-6xl font-semibold tracking-tighter text-white/90 md:text-8xl"><Counter value={s.value} /></dd>
            <dt className="mt-4 text-white/55">{s.label}</dt>
            <p className="mt-1 text-xs text-white/30">{s.value == null ? "Awaiting verified data" : ""}</p>
          </div>
        ))}
      </dl>
    </Section>
  );
}
