import { Building2, HeartHandshake, Landmark, Sprout, Check, FileText, Download, ArrowRight, ClipboardList, Search, Award, MessageSquare } from "lucide-react"
import Button from "../components/Button.jsx"
import Reveal from "../components/Reveal.jsx"
import PageHero from "../components/PageHero.jsx"
import Faq from "../components/Faq.jsx"

const grants = [
  {
    icon: Building2,
    title: "Building Maintenance",
    text: "Restoration and upkeep of historic meeting halls, chapels, and sanctuary spaces.",
  },
  {
    icon: HeartHandshake,
    title: "Community Outreach",
    text: "Funding for pastoral programmes, bereavement support, and local circle initiatives.",
  },
  {
    icon: Landmark,
    title: "Heritage Preservation",
    text: "Protecting the architectural and archival heritage of spiritualist organizations.",
  },
  {
    icon: Sprout,
    title: "Healing Sanctuaries",
    text: "Dedicated grants to establish and sustain spiritual healing spaces for practitioners.",
  },
]

const steps = [
  { icon: MessageSquare, title: "Initial Enquiry", text: "Contact our stewardship team to discuss your project and eligibility." },
  { icon: ClipboardList, title: "Application", text: "Complete the grant application form with supporting documentation." },
  { icon: Search, title: "Review", text: "Our trustees assess each application against our funding criteria." },
  { icon: Award, title: "Award & Support", text: "Approved grants are disbursed with ongoing stewardship guidance." },
]

const eligibility = [
  "Registered spiritualist church or affiliated community organization",
  "Based within the United Kingdom",
  "Demonstrable community or heritage benefit",
  "Sound financial governance and reporting",
  "Non-commercial, charitable use of funds",
]

const downloads = [
  { title: "Grant Application Form 2024", meta: "PDF · 320 KB" },
  { title: "Eligibility & Funding Guidelines", meta: "PDF · 180 KB" },
  { title: "Church Support Handbook", meta: "PDF · 1.2 MB" },
  { title: "Annual Stewardship Report 2023", meta: "PDF · 2.4 MB" },
]

const faqs = [
  {
    q: "How much funding can we apply for?",
    a: "Grant amounts vary by project scope. Building maintenance grants typically range from £2,000 to £25,000, while smaller community outreach grants start at £500. Our team will advise on appropriate amounts during your initial enquiry.",
  },
  {
    q: "How long does the application process take?",
    a: "From initial enquiry to award, the process usually takes six to ten weeks. Trustees review applications at quarterly meetings, so timing may depend on your submission date.",
  },
  {
    q: "Can individuals apply, or only organizations?",
    a: "Grants are awarded to registered spiritualist churches and affiliated community organizations. Individual practitioners may be supported indirectly through their affiliated church or sanctuary.",
  },
  {
    q: "Do you offer ongoing support after a grant is awarded?",
    a: "Yes. Every awarded grant includes access to our stewardship team for guidance on governance, reporting, and long-term sustainability throughout the project.",
  },
]

export default function Support() {
  return (
    <>
      <PageHero
        eyebrow="How We Help"
        title="Grants, Funding & Sanctuary Support"
        subtitle="We provide vital financial resources and pastoral guidance to sustain spiritualist churches, heritage sites, and healing sanctuaries across the UK."
      >
        <Button to="/contact" size="lg">
          Start an Enquiry
          <ArrowRight size={18} />
        </Button>
        <Button href="#downloads" variant="outline" size="lg">
          View Downloads
        </Button>
      </PageHero>

      {/* Grant information */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">What We Fund</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Our grants are designed to strengthen every dimension of community life, from bricks and mortar to pastoral
            care.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {grants.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 100}
              className="flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <g.icon size={22} strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-serif text-lg font-semibold text-foreground">{g.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{g.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Application process */}
      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">The Application Process</h2>
            <div className="mx-auto mt-4 h-px w-16 bg-accent" />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100} className="relative rounded-2xl border border-border bg-surface p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <s.icon size={20} strokeWidth={1.75} />
                  </div>
                  <span className="font-serif text-3xl font-bold text-border">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-serif text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + Church support */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 className="font-serif text-3xl font-bold text-foreground">Eligibility Criteria</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              To ensure our resources reach those who need them most, applicants should meet the following criteria.
            </p>
            <ul className="mt-6 space-y-3">
              {eligibility.map((e) => (
                <li key={e} className="flex items-start gap-3 text-sm text-foreground/85">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check size={14} />
                  </span>
                  {e}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="rounded-3xl bg-primary p-10 text-primary-foreground">
            <h3 className="font-serif text-2xl font-bold">Church Support Services</h3>
            <p className="mt-4 leading-relaxed text-primary-foreground/75">
              Beyond financial grants, we offer hands-on guidance for church stewardship, safeguarding, and governance.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-primary-foreground/90">
              {["Governance & trustee training", "Safeguarding policy support", "Heritage building advice", "Volunteer coordination"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check size={16} className="text-accent" />
                    {item}
                  </li>
                ),
              )}
            </ul>
            <Button to="/contact" variant="light" size="md" className="mt-8">
              Speak to Our Team
              <ArrowRight size={16} />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="bg-muted scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Downloads & Resources</h2>
            <div className="mx-auto mt-4 h-px w-16 bg-accent" />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {downloads.map((d, i) => (
              <Reveal key={d.title} delay={i * 80}>
                <a
                  href="#"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <FileText size={20} />
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{d.title}</p>
                      <p className="text-xs text-muted-foreground">{d.meta}</p>
                    </div>
                  </div>
                  <Download size={18} className="text-muted-foreground transition-colors group-hover:text-primary" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Frequently Asked Questions</h2>
          <div className="mx-auto mt-4 mb-12 h-px w-16 bg-accent" />
        </Reveal>
        <Faq items={faqs} />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20 lg:px-8">
        <Reveal className="rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">Ready to Apply for Support?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-primary-foreground/70">
            Begin your journey with a simple enquiry. Our stewardship team is here to guide you through every step.
          </p>
          <Button to="/contact" variant="light" size="lg" className="mt-8">
            Start Your Enquiry
            <ArrowRight size={17} />
          </Button>
        </Reveal>
      </section>
    </>
  )
}
