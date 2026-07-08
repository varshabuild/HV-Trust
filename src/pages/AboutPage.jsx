import { Sprout, Scale, HeartHandshake, Check, MapPin, Mail, ShieldCheck, User } from "lucide-react"
import Reveal from "../components/Reveal.jsx"
import ContactForm from "../components/ContactForm.jsx"

const values = [
  {
    icon: Sprout,
    wrap: "bg-primary text-primary-foreground",
    title: "Stewardship",
    text: "Managing resources with the utmost care and transparency to ensure long-term sustainability.",
  },
  {
    icon: Scale,
    wrap: "bg-accent text-accent-foreground",
    title: "Independence",
    text: "Remaining an impartial force, focused solely on the wellbeing of the spiritualist community.",
  },
  {
    icon: HeartHandshake,
    wrap: "bg-[#2b5d52] text-primary-foreground",
    title: "Compassion",
    text: "Leading with heart and understanding in every interaction and grant we provide.",
  },
]

const supportPoints = ["National Heritage Preservation", "Regional Educational Grants", "Local Community Coordination"]

const timeline = [
  { year: "1924", title: "Founded", text: "Established to preserve historic spiritualist meeting spaces." },
  { year: "1960s", title: "Nationwide Network", text: "Grew from a localized effort into a UK-wide organization." },
  { year: "1990s", title: "Educational Grants", text: "Launched accredited training and pastoral programmes." },
  { year: "2020s", title: "Digital Stewardship", text: "Modernized reporting and expanded regional coordination." },
]

const trustees = [
  { name: "Dr. Eleanor Hartley", role: "Chair of Trustees" },
  { name: "Rev. Thomas Ashford", role: "Pastoral Trustee" },
  { name: "Margaret Whitfield", role: "Honorary Treasurer" },
  { name: "James Corbin", role: "Education Lead" },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[72px]">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center lg:px-8 lg:py-20">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Our Stewardship</span>
            <h1 className="mt-4 font-serif text-4xl font-bold text-foreground text-balance sm:text-5xl">
              A Century of Spiritual Guardianship
            </h1>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">
              The HV Trust exists to sustain the spiritualist community across the UK through independent, compassionate
              stewardship and graceful support.
            </p>
          </Reveal>
        </div>
        <Reveal variant="fade" className="mx-auto max-w-5xl px-5 lg:px-8">
          <img
            src="/images/about-hero.png"
            alt="Watercolor of rolling English hills with grazing sheep"
            className="h-64 w-full rounded-2xl object-cover shadow-sm sm:h-80 lg:h-[26rem]"
          />
        </Reveal>
      </section>

      {/* Legacy */}
      <section className="mt-16 bg-muted">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-bold text-foreground">The Legacy of HV Trust</h2>
            <div className="mt-3 h-px w-14 bg-accent" />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Founded on the principles of integrity and communal faith, the HV Trust has served as a silent pillar for
              spiritualist organizations for over one hundred years. What began as a localized effort to preserve
              historic meeting spaces has evolved into a nationwide network of support.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our history is not merely measured in years, but in the dozens of communities we have helped stabilize
              during times of transition. As a registered UK charity, our mandate is clear: to ensure the spiritual
              heritage of our community is protected for the generations yet to come.
            </p>
          </Reveal>
          <Reveal delay={120} className="flex gap-4">
            <figure className="mt-10 flex-1 overflow-hidden rounded-2xl bg-surface shadow-sm">
              <img src="/images/architecture.png" alt="Historic stone archway detail" className="h-52 w-full object-cover" />
              <figcaption className="px-4 py-3">
                <p className="text-sm font-semibold text-foreground">Architectural Details</p>
                <p className="text-xs text-muted-foreground">Chapels founded 1868. Built from local Cotswold stone.</p>
              </figcaption>
            </figure>
            <div className="flex-1 overflow-hidden rounded-2xl shadow-sm">
              <img src="/images/letter.png" alt="Handwritten letter with a fountain pen" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Our Core Values</h2>
          <div className="mx-auto mt-4 h-px w-16 bg-accent" />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal
              key={v.title}
              delay={i * 120}
              className="flex flex-col items-center rounded-2xl border border-border bg-surface p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-full ${v.wrap}`}>
                <v.icon size={24} strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-foreground">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* UK-Wide Support + stats */}
      <section className="bg-muted">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-bold text-foreground">UK-Wide Support</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Our reach spans from the highlands of Scotland to the southern coasts of England. We provide specialized
              support for local circles, heritage buildings, and educational initiatives across every region of the
              United Kingdom.
            </p>
            <ul className="mt-6 space-y-3">
              {supportPoints.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm text-foreground/85">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check size={14} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-3xl border border-border bg-surface p-10 text-center shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Our Nationwide Network of Support
              </p>
              <div className="mt-8 flex items-center justify-center">
                <div className="rounded-2xl border border-border bg-background px-10 py-8">
                  <p className="font-serif text-5xl font-bold text-primary">48</p>
                  <p className="mt-2 text-sm font-medium text-foreground">Active Trust Projects</p>
                  <div className="my-4 h-px w-full bg-border" />
                  <p className="font-serif text-3xl font-bold text-accent">12</p>
                  <p className="mt-1 text-sm text-muted-foreground">UK Regions Served</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Our Journey</h2>
          <div className="mx-auto mt-4 h-px w-16 bg-accent" />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((t, i) => (
            <Reveal
              key={t.year}
              delay={i * 100}
              className="relative rounded-2xl border border-border bg-surface p-6 shadow-sm"
            >
              <span className="font-serif text-2xl font-bold text-accent">{t.year}</span>
              <h3 className="mt-2 font-serif text-lg font-semibold text-foreground">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Trustees */}
      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Our Trustees</h2>
            <div className="mx-auto mt-4 h-px w-16 bg-accent" />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustees.map((person, i) => (
              <Reveal
                key={person.name}
                delay={i * 100}
                className="flex flex-col items-center rounded-2xl border border-border bg-surface p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <User size={26} strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-serif text-lg font-semibold text-foreground">{person.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{person.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Get in Touch */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Get in Touch</h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
              We are here to answer your questions regarding stewardship, grant applications, or community support.
            </p>
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Email Us</p>
                  <p className="text-sm text-muted-foreground">stewardship@hvtrust.org.uk</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <ShieldCheck size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">UK Charity Details</p>
                  <p className="text-sm text-muted-foreground">
                    Registered Charity No. 12345678. A non-profit organization dedicated to spiritualist community grace.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Visit Us</p>
                  <p className="text-sm text-muted-foreground">Stewardship Hall, Warwickshire, United Kingdom</p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
