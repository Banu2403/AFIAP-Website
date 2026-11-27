"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { links } from "./content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${solid || open ? "glass !border-x-0 !border-t-0 !bg-ink/80" : ""}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-6 px-6 xl:h-20 xl:px-10">
        <a href="#home" aria-label="AFIAP home" className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"><Logo className="h-8 md:h-9" /></a>
        <ul className="hidden items-center gap-7 xl:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="text-sm text-white/65 transition hover:text-white focus-visible:text-white">{l.label}</a></li>
          ))}
        </ul>
        <SocialLinks size="sm" className="hidden xl:flex" />
        <button type="button" className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span className={`h-px w-6 bg-white transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-white transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="px-6 pb-8 xl:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block py-2.5 font-display text-3xl">{l.label}</a></li>
            ))}
          </ul>
          <SocialLinks className="mt-6" />
        </div>
      )}
    </header>
  );
}
