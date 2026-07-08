import Reveal from "./Reveal.jsx"

export default function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <section className="border-b border-border bg-muted pt-[72px]">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center lg:px-8 lg:py-20">
        <Reveal>
          {eyebrow && (
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</span>
          )}
          <h1 className="mt-4 font-serif text-4xl font-bold text-foreground text-balance sm:text-5xl">{title}</h1>
          {subtitle && <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">{subtitle}</p>}
          {children && <div className="mt-8 flex flex-wrap justify-center gap-4">{children}</div>}
        </Reveal>
      </div>
    </section>
  )
}
