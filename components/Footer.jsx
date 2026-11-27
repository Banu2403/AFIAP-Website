import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { links } from "./content";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-transparent to-navy/30">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10 md:py-20">
        <div>
          <Logo className="h-12 md:h-14" textClass="text-3xl" />
          <p className="mt-6 font-display text-xl font-medium">Azerbaijan First IT Assistance Platform</p>
          <p className="mt-3 max-w-sm text-white/55">Connecting talented Azerbaijani students with international technology and innovation competitions.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-4 text-sm text-white/40">Quick links</h2>
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="text-white/70 transition hover:text-white">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-sm text-white/40">Follow AFIAP</h2>
          <SocialLinks />
        </div>
      </div>
      <p className="mx-auto max-w-[88rem] border-t border-white/10 px-6 py-6 text-sm text-white/40 md:px-10">© {new Date().getFullYear()} AFIAP, Azerbaijan First IT Assistance Platform. All rights reserved.</p>
    </footer>
  );
}
