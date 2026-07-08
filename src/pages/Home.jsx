import { ArrowRight, HandCoins, GraduationCap, Sprout, Church, HeartHandshake, Landmark, Users, Calendar, MapPin, FileText } from "lucide-react"
import Button from "../components/Button.jsx"
import Reveal from "../components/Reveal.jsx"

const pillars = [
  {
    icon: HandCoins,
    iconWrap: "bg-[#d8ede8] text-primary",
    title: "Grants & Funding",
    text: "Providing vital financial resources for building maintenance, community outreach, and the preservation of spiritualist heritage sites across Britain.",
    link: { label: "Apply for Funding", to: "/support" },
  },
  {
    icon: GraduationCap,
    iconWrap: "bg-[#f4e6c4] text-accent-foreground",
    title: "Training & Education",
    text: "Accredited workshops and long-term courses designed to develop mediumistic potential, pastoral skills, and effective church stewardship.",
    link: { label: "Browse Courses", to: "/training" },
  },
  {
    icon: Sprout,
    iconWrap: "bg-[#dbe8f0] text-primary",
    title: "Healing & Sanctuary",
    text: "Supporting spiritual healing practices through dedicated grants for sanctuary spaces and continuing education for practitioners.",
    link: { label: "Find a Sanctuary", to: "/support" },
  },
]

const trustIcons = [Church, HeartHandshake, Landmark, Users]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center">
        <img
          src="/images/hero-valley.png"
          alt="Misty English countryside valley at dawn"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/55 to-background/10" />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-32 lg:px-8">
          <div className="max-w-2xl">
            <Reveal as="h1" className="font-serif text-4xl font-bold leading-[1.1] text-foreground text-balance sm:text-5xl lg:text-[3.4rem]">
              Supporting the Spiritualist Community with Stewardship and Grace
            </Reveal>
            <Reveal as="p" delay={120} className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              An independent UK charity providing grants, training, and spiritual support to nourish the growth of our
              shared community.
            </Reveal>
            <Reveal delay={240} className="mt-8 flex flex-wrap gap-4">
              <Button to="/support" size="lg">
                How We Can Support You
                <ArrowRight size={18} />
              </Button>
              <Button to="/about" variant="outline" size="lg">
                View Our Impact
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border bg-muted/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-6 lg:flex-row lg:justify-between lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Supporting Spiritualist Churches Across the UK
          </p>
          <div className="hidden h-px flex-1 bg-border lg:mx-8 lg:block" />
          <div className="flex items-center gap-8 text-primary/70">
            {trustIcons.map((Icon, i) => (
              <Icon key={i} size={26} strokeWidth={1.5} />
            ))}
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-24">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Our Core Pillars</h2>
          <div className="mx-auto mt-4 h-px w-16 bg-accent" />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 120}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-full ${p.iconWrap}`}>
                <p.icon size={22} strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-foreground">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              <Button
                to={p.link.to}
                variant="outline"
                size="sm"
                className="mt-6 self-start border-0 bg-transparent px-0 text-primary hover:translate-x-1 hover:shadow-none"
              >
                {p.link.label}
                <ArrowRight size={15} />
              </Button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Programme */}
      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <div className="grid items-stretch gap-0 overflow-hidden rounded-3xl bg-surface shadow-sm lg:grid-cols-2">
            <Reveal variant="fade" className="min-h-[320px]">
              <img src="/images/manor.png" alt="English country manor and gardens" className="h-full w-full object-cover" />
            </Reveal>
            <Reveal className="flex flex-col justify-center p-8 lg:p-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Upcoming Programme</span>
              <h3 className="mt-4 font-serif text-3xl font-bold text-foreground">Residential Teaching Programmes</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Experience deep spiritual immersion in our 2024 Residential Teaching Programme. Held in the tranquil
                surroundings of our country estate, these programmes offer intensive training in mediumship, philosophy,
                and spiritual healing under the guidance of world-class tutors.
              </p>
              <div className="mt-6 space-y-3 text-sm text-foreground/80">
                <div className="flex items-center gap-3">
                  <Calendar size={17} className="text-primary" />
                  September 12th – 18th, 2024
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={17} className="text-primary" />
                  Stewardship Hall, Warwickshire
                </div>
              </div>
              <Button to="/training" size="md" className="mt-8 self-start">
                Explore the Curriculum
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal className="rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">Transparent Stewardship</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-primary-foreground/70">
            As a registered charity, we are committed to the highest standards of financial integrity and spiritual
            responsibility. Read our latest stewardship report.
          </p>
          <Button href="#" variant="light" size="lg" className="mt-8">
            Download 2023 Report
            <FileText size={17} />
          </Button>
        </Reveal>
      </section>
    </>
  )
}
