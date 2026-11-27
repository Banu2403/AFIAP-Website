import Section from "./Section";
import { competitions } from "./content";

export default function Competitions() {
  return (
    <Section id="competitions" title="Competitions" intro="The international stages where AFIAP students compete. Logos, photos, and verified results are added as they are confirmed.">
      <div className="grid gap-4 md:grid-cols-2">
        {competitions.map((c) => (
          <article key={c.name} className={`group overflow-hidden rounded-3xl border border-white/10 bg-panel transition duration-500 hover:border-royal/60 ${c.wide ? "md:col-span-2" : ""}`}>
            <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-royal/10 to-transparent ${c.wide ? "h-56 md:h-72" : "h-56"}`}>
              <div className="grid-lines absolute inset-0 transition-transform duration-700 group-hover:scale-110" aria-hidden="true" />
              <span className="relative text-sm text-white/40">Competition photo</span>
            </div>
            <div className={`p-7 md:p-9 ${c.wide ? "md:grid md:grid-cols-[1.2fr_1fr] md:gap-10" : ""}`}>
              <div>
                <div className="mb-6 flex h-14 w-28 items-center justify-center rounded-xl border border-dashed border-white/20 text-xs text-white/40">Logo</div>
                <h3 className="font-display text-3xl font-semibold tracking-tight">{c.name}</h3>
                <p className="mt-3 max-w-md text-white/60">{c.text}</p>
              </div>
              <dl className="mt-7 border-t border-white/10 pt-5 text-sm md:mt-0 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <dt className="text-white/40">Verified achievements</dt>
                <dd className="mt-1 text-white/75">To be added after verification</dd>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
