import { Link } from "react-router-dom"

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-[15px]",
  sm: "px-4 py-2 text-sm",
}

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-[#0e332f] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20",
  outline:
    "border border-border bg-surface text-foreground hover:border-primary hover:text-primary hover:-translate-y-0.5 hover:shadow-md",
  light: "bg-surface text-primary hover:bg-background hover:-translate-y-0.5 hover:shadow-lg",
  ghostOnDark:
    "border border-white/30 text-primary-foreground hover:bg-white/10 hover:-translate-y-0.5",
}

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
