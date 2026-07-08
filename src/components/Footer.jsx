import { Link } from "react-router-dom";
import { Mail, Share2 } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

const quickLinks = [
  { label: "Apply for Funding", to: "/support" },
  { label: "Residential Courses", to: "/training" },
  { label: "Healing Directory", to: "/support" },
  { label: "Church Support", to: "/support" },
]

const resources = [
  { label: "Stewardship Report", to: "/about" },
  { label: "Safeguarding", to: "/about" },
  { label: "Training Portal", to: "/training" },
  { label: "Our Mission", to: "/about" },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:pr-6">
            <h3 className="font-serif text-lg font-bold text-foreground">HV Trust</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Dedicated to supporting the spiritualist movement through financial assistance, educational excellence, and
              pastoral care. A beacon of stability in an evolving spiritual landscape.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-foreground/80 transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Resources
            </h4>
            <ul className="mt-4 space-y-3">
              {resources.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-foreground/80 transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-foreground/80">
              <li>
                <a href="mailto:info@hvtrust.org.uk" className="transition-colors hover:text-primary">
                  info@hvtrust.org.uk
                </a>
              </li>
              <li>
                <a href="tel:+441234567890" className="transition-colors hover:text-primary">
                  +44 (0) 1234 567890
                </a>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              {[
  { icon: Share2, label: "Share" },
  { icon: Mail, label: "Email" },
  { icon: FaFacebook, label: "Facebook" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaTwitter, label: "Twitter" },
  { icon: FaLinkedin, label: "LinkedIn" },
].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p className="max-w-lg text-pretty">
            © 2024 HV Trust. A UK Registered Charity. Supporting the spiritualist community with stewardship and grace.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link to="/about" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/about" className="transition-colors hover:text-primary">
              Terms of Service
            </Link>
            <Link to="/about" className="transition-colors hover:text-primary">
              Safeguarding
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
