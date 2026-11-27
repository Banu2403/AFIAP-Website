"use client";
import { motion } from "framer-motion";
import Section from "./Section";
import { partners } from "./content";

export default function Partners() {
  return (
    <Section id="partners" title="Working with organizations beyond borders." intro="International collaboration gives Azerbaijani students access that local effort alone cannot reach.">
      <div className="grid gap-4 md:grid-cols-2">
        {partners.map((p) => (
          <motion.article key={p.name} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className="glass group flex min-h-[26rem] flex-col justify-between rounded-3xl p-8 md:p-10">
            <div className="flex h-44 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] transition group-hover:border-electric/50">
              <span className="font-display text-4xl font-semibold tracking-tight text-white/30 transition group-hover:text-white/70">{p.name}</span>
            </div>
            <div className="mt-10">
              <h3 className="font-display text-3xl font-semibold">{p.name}</h3>
              <p className="mt-3 max-w-md text-white/60">{p.text}</p>
              <p className="mt-6 text-xs text-white/35">Official logo to be added</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
