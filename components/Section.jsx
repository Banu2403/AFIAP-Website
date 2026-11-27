export default function Section({ id, title, intro, children, className = "" }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative mx-auto max-w-[88rem] px-6 py-24 md:px-10 md:py-32 ${className}`}>
      {title && (
        <header className="mb-12 max-w-4xl border-t border-white/10 pt-6 md:mb-16">
          <h2 id={`${id}-title`} className="font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">{title}</h2>
          {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/60">{intro}</p>}
        </header>
      )}
      {children}
    </section>
  );
}
