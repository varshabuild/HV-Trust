import { Sparkles, HeartPulse, HandHeart, Landmark, Clock, ArrowRight, Calendar, MapPin, User, GraduationCap } from "lucide-react"
import Button from "../components/Button.jsx"
import Reveal from "../components/Reveal.jsx"
import PageHero from "../components/PageHero.jsx"
import Faq from "../components/Faq.jsx"

const categories = [
  { icon: Sparkles, label: "Mediumship" },
  { icon: HeartPulse, label: "Spiritual Healing" },
  { icon: HandHeart, label: "Pastoral Care" },
  { icon: Landmark, label: "Church Stewardship" },
]

const courses = [
  {
    tag: "Mediumship",
    title: "Foundations of Mediumship",
    text: "A structured introduction to mediumistic development, attunement, and ethical practice.",
    duration: "8 weeks",
  },
  {
    tag: "Healing",
    title: "Spiritual Healing Certification",
    text: "Accredited training in hands-on and distant healing within a sanctuary setting.",
    duration: "12 weeks",
  },
  {
    tag: "Pastoral",
    title: "Pastoral Care & Bereavement",
    text: "Develop the skills to offer compassionate support during times of loss and transition.",
    duration: "6 weeks",
  },
  {
    tag: "Stewardship",
    title: "Church Governance Essentials",
    text: "Practical training in trusteeship, safeguarding, and sustainable church administration.",
    duration: "4 weeks",
  },
  {
    tag: "Mediumship",
    title: "Advanced Platform Demonstration",
    text: "Refine your public demonstration technique with guidance from world-class tutors.",
    duration: "10 weeks",
  },
  {
    tag: "Philosophy",
    title: "Spiritualist Philosophy & History",
    text: "Explore the rich intellectual heritage and founding principles of the movement.",
    duration: "8 weeks",
  },
]

const tutors = [
  { name: "Sylvia Merrow", role: "Senior Mediumship Tutor" },
  { name: "Rev. Alan Pryce", role: "Pastoral Care Lead" },
  { name: "Dr. Nadia Okonkwo", role: "Healing Programme Director" },
  { name: "Geoffrey Lane", role: "Stewardship & Governance" },
]

const events = [
  { date: "Sep 12–18, 2024", title: "Residential Teaching Programme", place: "Stewardship Hall, Warwickshire" },
  { date: "Oct 05, 2024", title: "Introduction to Spiritual Healing Workshop", place: "Online · Live" },
  { date: "Nov 22–24, 2024", title: "Pastoral Care Weekend Retreat", place: "Lakeside Centre, Cumbria" },
]

const faqs = [
  {
    q: "Are your courses accredited?",
    a: "Yes. Our certification programmes are internally accredited by the HV Trust and recognized by affiliated spiritualist organizations across the UK. Certificates are awarded upon successful completion and assessment.",
  },
  {
    q: "Do I need prior experience to enroll?",
    a: "Foundation courses are open to all, with no prior experience required. Advanced courses may require completion of a foundation programme or an equivalent demonstration of ability.",
  },
  {
    q: "Are residential programmes fully catered?",
    a: "Residential programmes at our country estate include full board accommodation, all meals, and course materials. Bursaries are available for those who require financial assistance.",
  },
  {
    q: "Can courses be taken online?",
    a: "Many of our workshops and foundation courses are available live online. Practical certification programmes, particularly in healing, include an in-person assessment component.",
  },
]

export default function Training() {
  return (
    <>
      <PageHero
        eyebrow="Learning & Development"
        title="Training & Education"
        subtitle="Accredited workshops, residential programmes, and long-term courses designed to nurture mediumistic potential, pastoral skill, and effective church stewardship."
      >
        <Button to="/contact" size="lg">
          Enquire About Enrollment
          <ArrowRight size={18} />
        </Button>
      </PageHero>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Training Categories</h2>
          <div className="mx-auto mt-4 h-px w-16 bg-accent" />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal
              key={c.label}
              delay={i * 100}
              className="flex flex-col items-center rounded-2xl border border-border bg-surface p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <c.icon size={24} strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-serif text-lg font-semibold text-foreground">{c.label}</h3>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Residential feature */}
      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <div className="grid items-stretch overflow-hidden rounded-3xl bg-surface shadow-sm lg:grid-cols-2">
            <Reveal variant="fade" className="min-h-[300px]">
              <img src="/images/manor.png" alt="Residential estate for teaching programmes" className="h-full w-full object-cover" />
            </Reveal>
            <Reveal className="flex flex-col justify-center p-8 lg:p-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Flagship Programme</span>
              <h3 className="mt-4 font-serif text-3xl font-bold text-foreground">Residential Teaching Programmes</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Immerse yourself in intensive study at our tranquil country estate. Living and learning alongside fellow
                students and world-class tutors, residential programmes offer the deepest form of spiritual development
                in mediumship, philosophy, and healing.
              </p>
              <div className="mt-6 space-y-3 text-sm text-foreground/80">
                <div className="flex items-center gap-3">
                  <Calendar size={17} className="text-primary" /> September 12th – 18th, 2024
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={17} className="text-primary" /> Stewardship Hall, Warwickshire
                </div>
              </div>
              <Button to="/contact" size="md" className="mt-8 self-start">
                Explore the Curriculum
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Course cards */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Our Courses & Workshops</h2>
          <div className="mx-auto mt-4 h-px w-16 bg-accent" />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => (
            <Reveal
              key={course.title}
              delay={i * 80}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/5"
            >
              <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                {course.tag}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">{course.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{course.text}</p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock size={15} />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1 text-sm font-medium text-primary transition-transform group-hover:translate-x-1">
                  Learn More <ArrowRight size={15} />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tutors */}
      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Our Tutors</h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Learn from experienced practitioners dedicated to the highest standards of teaching and pastoral care.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tutors.map((t, i) => (
              <Reveal
                key={t.name}
                delay={i * 100}
                className="flex flex-col items-center rounded-2xl border border-border bg-surface p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <User size={26} strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-serif text-lg font-semibold text-foreground">{t.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Upcoming Events</h2>
          <div className="mx-auto mt-4 mb-12 h-px w-16 bg-accent" />
        </Reveal>
        <div className="mx-auto max-w-3xl space-y-4">
          {events.map((e, i) => (
            <Reveal key={e.title} delay={i * 80}>
              <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <GraduationCap size={22} />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{e.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {e.date} · {e.place}
                    </p>
                  </div>
                </div>
                <Button to="/contact" variant="outline" size="sm" className="shrink-0">
                  Register
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Frequently Asked Questions</h2>
            <div className="mx-auto mt-4 mb-12 h-px w-16 bg-accent" />
          </Reveal>
          <Faq items={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal className="rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">Begin Your Learning Journey</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-primary-foreground/70">
            Whether you are taking your first steps or deepening a lifelong practice, our tutors are here to guide you.
          </p>
          <Button to="/contact" variant="light" size="lg" className="mt-8">
            Enquire About Enrollment
            <ArrowRight size={17} />
          </Button>
        </Reveal>
      </section>
    </>
  )
}
