import Section from "./Section";
import { about } from "./content";

const name = [["A", "zerbaijan"], ["F", "irst"], ["I", "T"], ["A", "ssistance"], ["P", "latform"]];

export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="about-title" className="mb-8 max-w-sm text-lg font-normal text-white/60">About us: a youth-driven technology initiative, built for the students who will shape what comes next.</h2>
          <p className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.98] tracking-tight" aria-label="Azerbaijan First IT Assistance Platform">
            {name.map(([a, b]) => (
              <span key={a + b} className="block" aria-hidden="true">
                <span className="text-royal">{a}</span><span className="text-white/35">{b}</span>
              </span>
            ))}
          </p>
        </div>

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {about.map((p) => (
            <li key={p.title} className="group relative py-9 transition-colors duration-500 hover:bg-white/[0.02] md:py-12">
              <span className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-royal transition-transform duration-500 group-hover:scale-y-100" aria-hidden="true" />
              <h3 className="font-display text-3xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-4 md:text-4xl">{p.title}</h3>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/60 transition-transform duration-500 group-hover:translate-x-4">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
