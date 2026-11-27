"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import { focus } from "./content";

const spin = { animate: { rotate: 360 }, transition: { duration: 30, repeat: Infinity, ease: "linear" } };

const visuals = {
  ai: (c) => (
    <svg viewBox="0 0 200 200" fill="none" stroke={c} strokeWidth="1">
      {[[30,50,100,30],[30,50,100,100],[30,50,100,170],[30,150,100,30],[30,150,100,100],[30,150,100,170],[100,30,170,100],[100,100,170,100],[100,170,170,100]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} opacity=".4" />)}
      {[[30,50],[30,150],[100,30],[100,100],[100,170],[170,100]].map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r="7" fill={c} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }} />
      ))}
    </svg>
  ),
  robotics: (c) => (
    <motion.svg viewBox="0 0 200 200" fill="none" stroke={c} strokeWidth="1" {...spin}>
      <circle cx="100" cy="100" r="90" opacity=".25" /><circle cx="100" cy="100" r="60" opacity=".4" strokeDasharray="4 6" /><circle cx="100" cy="100" r="28" />
      <line x1="100" y1="100" x2="100" y2="10" strokeWidth="2" /><circle cx="100" cy="10" r="6" fill={c} />
    </motion.svg>
  ),
  cyber: (c) => (
    <svg viewBox="0 0 200 200" fill="none" stroke={c} strokeWidth="1.2">
      <path d="M100 20 170 50v50c0 40-30 68-70 82-40-14-70-42-70-82V50z" opacity=".6" />
      <path d="M100 55 140 72v28c0 24-17 40-40 50-23-10-40-26-40-50V72z" opacity=".35" />
      <motion.line x1="35" x2="165" animate={{ y1: [40, 170, 40], y2: [40, 170, 40] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} strokeWidth="2" />
    </svg>
  ),
  cs: (c) => (
    <svg viewBox="0 0 200 200" fill="none" stroke={c} strokeWidth="1.2">
      <path d="M70 55 25 100l45 45M130 55l45 45-45 45" />
      <motion.path d="M112 45 88 155" strokeWidth="2" animate={{ pathLength: [0, 1, 1, 0] }} transition={{ duration: 4, repeat: Infinity }} />
    </svg>
  ),
};

export default function Focus() {
  const [active, setActive] = useState(0);
  return (
    <Section id="focus" title="Four fields. One direction." intro="Each focus area has its own community, mentors, and path to international stages.">
      <div className="flex flex-col gap-3 lg:h-[36rem] lg:flex-row">
        {focus.map((f, i) => {
          const on = active === i;
          return (
            <article
              key={f.id}
              tabIndex={0}
              aria-label={f.title}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`group relative min-h-[20rem] flex-1 cursor-pointer overflow-hidden rounded-3xl border p-7 outline-none transition-[flex,border-color] duration-700 ease-[cubic-bezier(.22,1,.36,1)] focus-visible:ring-2 focus-visible:ring-electric md:p-9 ${on ? "lg:flex-[3.2]" : "lg:flex-1"}`}
              style={{ borderColor: on ? `${f.color}66` : "rgba(255,255,255,.08)", background: `radial-gradient(110% 80% at 100% 0%, ${f.color}${on ? "2b" : "12"}, transparent 62%), #0A0C14` }}
            >
              <div className={`pointer-events-none absolute -right-6 -top-6 h-64 w-64 transition-all duration-700 md:h-80 md:w-80 ${on ? "scale-110 opacity-100" : "scale-90 opacity-40"}`}>{visuals[f.id](f.color)}</div>
              <div className="relative flex h-full flex-col justify-end">
                <h3 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{f.short}</h3>
                <div className={`grid transition-all duration-700 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 lg:opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="mt-4 text-sm" style={{ color: f.color }}>{f.title}</p>
                    <p className="mt-2 max-w-sm text-white/65">{f.text}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
