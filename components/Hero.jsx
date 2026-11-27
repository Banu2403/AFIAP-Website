"use client";
import { motion } from "framer-motion";
import ParticleField from "./ParticleField";
import Logo from "./Logo";

const words = "Building Azerbaijan's Next Generation of Innovators.".split(" ");
const ease = [0.22, 1, 0.36, 1];
const areas = ["Robotics & Autonomous Systems", "Artificial Intelligence", "Cybersecurity", "Computer Science"];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden px-6 pb-10 pt-28 md:min-h-screen md:px-10 md:pb-14">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="absolute left-[58%] top-[-24%] h-[72vh] w-[70vw] -translate-x-1/2 rounded-full bg-royal/20 blur-[150px]" aria-hidden="true" />
      <div className="absolute bottom-[-24%] right-[-12%] h-[52vh] w-[48vw] rounded-full bg-[#6e8cff]/10 blur-[140px]" aria-hidden="true" />
      <ParticleField />

      <div className="relative mx-auto w-full max-w-[88rem]">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="mb-8 flex items-center gap-5 md:mb-12">
          <Logo className="h-12 md:h-16" textClass="text-4xl" />
          <span className="hidden h-12 w-px bg-white/15 sm:block" aria-hidden="true" />
          <p className="hidden max-w-[15rem] text-xs uppercase leading-relaxed tracking-[0.18em] text-white/45 sm:block">Azerbaijan&apos;s youth technology platform</p>
        </motion.div>

        <h1 className="max-w-[70rem] font-display text-[clamp(3rem,7.2vw,7rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span className="mr-[0.22em] inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.3 + i * 0.09 }}>{w}</motion.span>
            </span>
          ))}
        </h1>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1.15 }} className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[1.1fr_1fr] md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-white/70 md:text-xl">
            AFIAP, the Azerbaijan First IT Assistance Platform, connects talented Azerbaijani students with international technology and innovation competitions.
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a href="#about" className="btn btn-primary">Discover AFIAP</a>
            <a href="#competitions" className="btn btn-ghost">Explore Competitions</a>
          </div>
        </motion.div>

        <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.5 }} className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-6 text-sm text-white/50 md:mt-20">
          {areas.map((a) => (
            <li key={a} className="flex items-center gap-2.5"><span className="h-1.5 w-1.5 rounded-full bg-royal" />{a}</li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
