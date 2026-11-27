import Image from "next/image";
import Section from "./Section";
import { team } from "./content";

export default function Team() {
  return (
    <Section id="team" title="Our team" intro="The people who build, lead, and run AFIAP.">
      <div className="space-y-20">
        {team.map((g) => (
          <div key={g.title}>
            <h3 className="mb-6 border-b border-white/10 pb-4 font-display text-2xl font-medium tracking-tight text-white/80">{g.title}</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {g.members.map((m, i) => (
                <li key={i} className="group glass overflow-hidden rounded-3xl transition duration-500 hover:!border-royal/60">
                  <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-royal/10 to-transparent">
                    {m.photo ? (
                      <Image src={m.photo} alt={m.name} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full items-center justify-center font-display text-7xl font-semibold text-white/10">{m.name.charAt(0)}</div>
                    )}
                  </div>
                  <div className="flex items-end justify-between gap-4 p-6">
                    <div>
                      <h4 className="font-display text-xl font-semibold">{m.name}</h4>
                      <p className="mt-1 text-sm text-white/55">{m.role}</p>
                    </div>
                    <a href={m.linkedin} target={m.linkedin.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-royal hover:bg-royal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
