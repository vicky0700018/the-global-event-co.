import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
  Youtube,
} from "lucide-react";
import { telHref, useSite, waHref } from "@/lib/site-query";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
] as const;

const QUICK_LINKS = [
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/gallery", label: "Gallery" },
  { to: "/packages", label: "Packages & Pricing" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/blog", label: "Blog & Guides" },
  { to: "/contact", label: "Contact Us" },
] as const;

function Header() {
  const { brand, contact } = useSite();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-logo-cream/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2 sm:px-6 lg:flex lg:justify-between lg:px-8">
        <Link to="/" className="flex min-w-0 items-center" aria-label={`${brand.name} home`}>
          <img
            src={brand.logoLight}
            alt={brand.name}
            width={1000}
            height={339}
            className="h-12 w-auto sm:h-14"
          />
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-0.5 rounded-full border border-border bg-card/80 p-1 shadow-xs lg:flex"
        >
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium text-foreground/80 transition-colors hover:text-gold-ink"
              activeProps={{
                className:
                  "rounded-full px-3.5 py-1.5 text-[0.8rem] font-semibold bg-primary text-primary-foreground hover:text-primary-foreground",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={telHref(contact.phone)}
            className="gradient-gold hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-noir shadow-luxe transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {contact.phone}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-logo-cream px-4 pb-4 pt-2 lg:hidden"
        >
          <ul className="grid gap-1">
            {[
              ...NAV,
              { to: "/packages", label: "Packages & Pricing" } as const,
              { to: "/blog", label: "Blog & Guides" } as const,
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-sm font-medium text-foreground/85"
                  activeProps={{
                    className:
                      "block rounded-xl px-4 py-2.5 text-sm font-semibold bg-primary text-primary-foreground",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={telHref(contact.phone)}
            className="gradient-gold mt-3 flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-noir"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {contact.phone}
          </a>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const { brand, contact, hours, portfolioCategories } = useSite();
  const socials = [
    { href: contact.instagram, label: "Instagram", icon: Instagram },
    { href: contact.facebook, label: "Facebook", icon: Facebook },
    { href: contact.youtube, label: "YouTube", icon: Youtube },
  ].filter((s) => s.href);
  return (
    <footer className="bg-noir text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:px-10">
        <div>
          <img
            src={brand.logoDark}
            alt={brand.name}
            width={800}
            height={800}
            loading="lazy"
            className="h-32 w-32 rounded-full"
          />
          <p className="mt-4 font-display text-lg uppercase tracking-wide text-champagne">
            {brand.name}
          </p>
          <p className="mt-1 text-[0.7rem] tracking-[0.3em] text-gold">{brand.tagline}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">{brand.footerBlurb}</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-noir"
                  >
                    <s.icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Quick links">
          <h2 className="font-display text-lg text-champagne">Quick Links</h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Celebrations">
          <h2 className="font-display text-lg text-champagne">Celebrations</h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {portfolioCategories.map((c) => (
              <li key={c.id}>
                <Link
                  to="/portfolio"
                  search={{ cat: c.slug }}
                  className="transition-colors hover:text-gold"
                >
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services" className="transition-colors hover:text-gold">
                Event Management
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-lg text-champagne">Get in Touch</h2>
          <ul className="mt-4 grid gap-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span className="flex flex-wrap gap-x-2">
                <a href={telHref(contact.phone)} className="hover:text-gold">
                  {contact.phone}
                </a>
                {contact.secondaryPhone && (
                  <a href={telHref(contact.secondaryPhone)} className="hover:text-gold">
                    / {contact.secondaryPhone}
                  </a>
                )}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${contact.email}`} className="min-w-0 break-all hover:text-gold">
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{contact.address}</span>
            </li>
          </ul>
          <h3 className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">
            Business Hours
          </h3>
          <dl className="mt-2 divide-y divide-cream/10 text-xs">
            {hours.map((h) => (
              <div key={h.id} className="flex justify-between gap-4 py-1.5">
                <dt>{h.day}</dt>
                <dd className="font-semibold text-cream">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 py-5 text-center text-xs text-cream/60 sm:px-8 lg:flex-row lg:justify-between lg:px-10 lg:text-left">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p className="tracking-[0.25em] text-gold">{brand.tagline}</p>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>{brand.credit}</span>
            <Link
              to="/admin"
              className="font-semibold text-champagne underline-offset-4 hover:underline"
            >
              Admin Login
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingButtons() {
  const { contact } = useSite();
  const items = [
    {
      href: contact.instagram,
      label: "Follow us on Instagram",
      icon: Instagram,
      external: true,
    },
    {
      href: waHref(contact.whatsapp, contact.whatsappMessage),
      label: "Chat with us on WhatsApp",
      icon: MessageCircle,
      external: true,
    },
    { href: telHref(contact.phone), label: "Call us", icon: Phone, external: false },
  ];
  return (
    <ul className="fixed bottom-4 right-3 z-30 flex flex-col gap-2.5 sm:bottom-6 sm:right-5 sm:gap-3">
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={item.label}
            title={item.label}
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/70 bg-noir text-gold shadow-luxe transition-all duration-300 hover:scale-110 hover:bg-gold hover:text-noir sm:h-12 sm:w-12"
          >
            <item.icon className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
