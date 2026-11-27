"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Section from "./Section";
import { partners } from "./content";

export default function Partnerships() {
  return (
    <Section id="partnerships" title="Partnerships" intro="Official partners who help open international doors for Azerbaijani students.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((p) => (
          <motion.li key={p.name} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className="glass group flex min-h-[19rem] flex-col justify-between rounded-3xl p-7 hover:!border-royal/60">
            <div className="relative flex h-32 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-4 transition group-hover:border-royal/60">
              {p.logo ? <Image src={p.logo} alt={`${p.name} logo`} fill sizes="320px" className="object-contain p-5" /> : <span className="text-center font-display text-lg font-semibold text-white/30 transition group-hover:text-white/70">{p.name}</span>}
            </div>
            <div className="mt-8">
              <h3 className="font-display text-xl font-semibold tracking-tight">{p.name}</h3>
              {p.href ? (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-royal underline-offset-4 hover:underline focus-visible:underline">Visit website</a>
              ) : (
                <p className="mt-3 text-xs text-white/35">Official logo and link to be added</p>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
