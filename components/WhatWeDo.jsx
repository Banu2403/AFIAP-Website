"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "./Section";
import { activities } from "./content";

const svg = { viewBox: "0 0 200 200", fill: "none", stroke: "currentColor", strokeWidth: 1.2, className: "h-full w-full" };
const pulse = (i) => ({ animate: { opacity: [0.3, 1, 0.3] }, transition: { duration: 3, repeat: Infinity, delay: i * 0.4 } });

const visuals = {
  robotics: (
    <motion.svg {...svg} animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
      <circle cx="100" cy="100" r="90" opacity=".25" /><circle cx="100" cy="100" r="60" opacity=".45" strokeDasharray="4 6" /><circle cx="100" cy="100" r="28" />
      <line x1="100" y1="100" x2="100" y2="10" strokeWidth="2" /><circle cx="100" cy="10" r="6" fill="currentColor" />
    </motion.svg>
  ),
  ai: (
    <svg {...svg}>
      {[[30,50,100,30],[30,50,100,100],[30,50,100,170],[30,150,100,30],[30,150,100,100],[30,150,100,170],[100,30,170,100],[100,100,170,100],[100,170,170,100]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} opacity=".4" />)}
      {[[30,50],[30,150],[100,30],[100,100],[100,170],[170,100]].map(([x, y], i) => <motion.circle key={i} cx={x} cy={y} r="7" fill="currentColor" {...pulse(i)} />)}
    </svg>
  ),
  cyber: (
    <svg {...svg}>
      <path d="M100 20 170 50v50c0 40-30 68-70 82-40-14-70-42-70-82V50z" opacity=".6" />
      <path d="M100 55 140 72v28c0 24-17 40-40 50-23-10-40-26-40-50V72z" opacity=".35" />
      <motion.line x1="35" x2="165" animate={{ y1: [40, 170, 40], y2: [40, 170, 40] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} strokeWidth="2" />
    </svg>
  ),
  cs: (
    <svg {...svg}>
      <path d="M70 55 25 100l45 45M130 55l45 45-45 45" />
      <motion.path d="M112 45 88 155" strokeWidth="2" animate={{ pathLength: [0, 1, 1, 0] }} transition={{ duration: 4, repeat: Infinity }} />
    </svg>
  ),
  prep: (
    <svg {...svg}>
      <circle cx="100" cy="100" r="85" opacity=".25" /><circle cx="100" cy="100" r="55" opacity=".5" /><circle cx="100" cy="100" r="25" />
      <path d="M100 5v50M100 145v50M5 100h50M145 100h50" opacity=".5" />
      <motion.circle cx="100" cy="100" r="6" fill="currentColor" animate={{ scale: [1, 1.8, 1] }} style={{ transformOrigin: "100px 100px" }} transition={{ duration: 2.4, repeat: Infinity }} />
    </svg>
  ),
  students: (
    <svg {...svg}>
      <path d="M100 50 45 140M100 50l55 90M45 140h110" opacity=".45" />
      {[[100, 50], [45, 140], [155, 140]].map(([x, y], i) => <motion.circle key={i} cx={x} cy={y} r="14" fill="currentColor" {...pulse(i)} />)}
    </svg>
  ),
};

export default function WhatWeDo() {
  const [active, setActive] = useState(0);
  const a = activities[active];
  return (
    <Section id="what-we-do" title="What we do" intro="Six areas of work, one purpose: getting Azerbaijani students onto international stages, prepared and in a team.">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <ul className="border-y border-white/10">
          {activities.map((x, i) => {
            const on = i === active;
            return (
              <li key={x.id} className="border-b border-white/10 last:border-b-0">
                <button type="button" aria-expanded={on} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} className="relative w-full py-6 pl-6 text-left outline-none focus-visible:bg-white/[0.03] md:py-7">
                  <span className={`absolute left-0 top-0 h-full w-px origin-top bg-royal transition-transform duration-500 ${on ? "scale-y-100" : "scale-y-0"}`} aria-hidden="true" />
                  <h3 className={`font-display text-xl font-medium tracking-tight transition-colors duration-500 md:text-2xl ${on ? "text-white" : "text-white/45"}`}>{x.title}</h3>
                  <span className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="overflow-hidden"><span className="mt-3 block max-w-md text-white/60">{x.text}</span></span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="lg:sticky lg:top-32 lg:self-start">
          <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-white/10 transition-colors duration-700" style={{ background: `radial-gradient(90% 70% at 70% 10%, ${a.color}33, transparent 65%), #0A1430` }}>
            <AnimatePresence mode="wait">
              <motion.div key={a.id} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.35 }} className="absolute inset-0 p-12" style={{ color: a.color }}>
                {visuals[a.id]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="glass mt-16 rounded-3xl p-8 md:mt-24 md:p-12">
        <p className="max-w-3xl font-display text-2xl font-medium leading-snug tracking-tight md:text-4xl">
          AFIAP is not a conventional educational institution.
          <span className="text-white/55"> We help students prepare for competitions, form teams, and access international opportunities.</span>
        </p>
      </div>
    </Section>
  );
}
