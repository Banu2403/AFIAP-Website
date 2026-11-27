import Section from "./Section";
import { initiatives } from "./content";

export default function Initiatives() {
  return (
    <Section id="initiatives" title="Where talent meets the arena." intro="From robotics floors to security challenges, AFIAP helps students show up and compete internationally.">
      <div className="grid gap-4 md:grid-cols-6">
        {initiatives.map((c) => (
          <article key={c.title} className={`group overflow-hidden rounded-3xl border border-white/10 bg-panel transition duration-500 hover:border-electric/40 ${c.wide ? "md:col-span-4" : "md:col-span-2"}`}>
            <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br from-white/[0.04] to-transparent md:aspect-auto md:h-64">
              <div className="grid-lines absolute inset-0 opacity-70 transition-transform duration-700 group-hover:scale-110" aria-hidden="true" />
              <span className="relative text-sm text-white/40">Competition photo</span>
            </div>
            <div className="p-7 md:p-8">
              <h3 className="font-display text-2xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 max-w-md text-white/60">{c.text}</p>
              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-5 text-sm">
                <div><dt className="text-white/35">Results</dt><dd className="text-white/70">To be added</dd></div>
                <div><dt className="text-white/35">Next initiative</dt><dd className="text-white/70">To be announced</dd></div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
