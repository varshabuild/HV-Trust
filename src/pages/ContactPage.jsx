import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react"
import Reveal from "../components/Reveal.jsx"
import PageHero from "../components/PageHero.jsx"
import ContactForm from "../components/ContactForm.jsx"

const details = [
  { icon: Mail, label: "Email Us", value: "info@hvtrust.org.uk", href: "mailto:info@hvtrust.org.uk" },
  { icon: Phone, label: "Call Us", value: "+44 (0) 1234 567890", href: "tel:+441234567890" },
  { icon: MapPin, label: "Visit Us", value: "Stewardship Hall, Warwickshire, United Kingdom" },
  { icon: Clock, label: "Office Hours", value: "Monday – Friday, 9:00am – 5:00pm" },
]

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="We Are Here to Help"
        subtitle="Whether you have a question about grants, training, or stewardship, our team is ready to offer guidance with care and discretion."
      />

      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Contact Details</h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
              Reach out through any of the channels below, or send us a message using the form and we will respond as
              soon as we are able.
            </p>
            <ul className="mt-8 space-y-6">
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <d.icon size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{d.label}</p>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="text-sm text-muted-foreground">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-border bg-muted p-6">
              <ShieldCheck size={22} className="mt-0.5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-semibold text-foreground">UK Registered Charity</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Registered Charity No. 12345678. A non-profit organisation dedicated to spiritualist community grace.
                </p>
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
