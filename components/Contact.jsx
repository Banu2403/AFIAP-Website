import Section from "./Section";
import Icon from "./Icon";
import { email, social } from "./content";

const mail = (s) => `mailto:${email}?subject=${encodeURIComponent(s)}`;
const rows = [
  { title: "Email contact", text: email, href: `mailto:${email}` },
  { title: "Partnership inquiries", text: "Organizations that want to partner with AFIAP.", href: mail("Partnership inquiry") },
  { title: "Collaboration opportunities", text: "Competitions, events, and joint projects.", href: mail("Collaboration opportunity") },
];

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <ul className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-panel">
          {rows.map((r) => (
            <li key={r.title}>
              <a href={r.href} className="group relative block p-8 transition-colors duration-500 hover:bg-royal/10 focus-visible:bg-royal/10 focus-visible:outline-none md:p-10">
                <h3 className="font-display text-2xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-3 md:text-3xl">{r.title}</h3>
                <p className="mt-2 text-white/60 transition-transform duration-500 group-hover:translate-x-3">{r.text}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-panel p-8 md:p-10">
          <div className="absolute -right-1/4 -top-1/3 h-3/4 w-3/4 rounded-full bg-royal/20 blur-[110px]" aria-hidden="true" />
          <h3 className="relative font-display text-2xl font-semibold tracking-tight md:text-3xl">Connect With AFIAP</h3>
          <ul className="relative mt-8 grid grid-cols-2 gap-3">
            {social.map((s) => (
              <li key={s.id}>
                <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group glass flex h-full flex-col justify-between gap-8 rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:!border-royal hover:!bg-royal/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal">
                  <Icon id={s.id} className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
                  <span>
                    <span className="block font-medium">{s.label}</span>
                    <span className="block text-xs text-white/40">Link to be added</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
