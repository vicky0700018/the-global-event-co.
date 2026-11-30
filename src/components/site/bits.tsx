import { useState, type ReactNode } from "react";
import { CheckCircle2, Clock, Eye, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { telHref, useSite, waHref } from "@/lib/site-query";
import type { Faq, Feature, Offering, PageHeader } from "@/lib/site-types";

export function pageHead(title: string, description: string, path: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as = "h2",
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
  light?: boolean;
}) {
  const Tag = as;
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className={light ? "eyebrow text-gold" : "eyebrow"}>{eyebrow}</p>
      <Tag
        className={`mt-4 text-3xl leading-tight sm:text-4xl lg:text-[2.75rem] ${light ? "text-ivory" : "text-noir"}`}
      >
        {title}
      </Tag>
      <span aria-hidden="true" className="gradient-gold mx-auto mt-5 block h-px w-16" />
      {subtitle && (
        <p
          className={`mt-5 text-sm leading-relaxed sm:text-base ${light ? "text-cream/80" : "text-muted-foreground"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PageBanner({
  header,
  chips,
  children,
}: {
  header: PageHeader;
  chips?: string[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-noir">
      <img
        src={header.image}
        alt=""
        width={1600}
        height={896}
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-noir/70 via-noir/55 to-noir/85" />
      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24 lg:py-28">
        <p className="eyebrow text-gold">{header.eyebrow}</p>
        <h1 className="mt-4 text-4xl leading-tight text-ivory sm:text-5xl lg:text-6xl">
          {header.title}
        </h1>
        <span aria-hidden="true" className="gradient-gold mx-auto mt-6 block h-px w-20" />
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-cream/85 sm:text-base">
          {header.subtitle}
        </p>
        {children && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div>
        )}
        {chips && chips.length > 0 && (
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {chips.map((c) => (
              <li
                key={c}
                className="rounded-full border border-gold/40 bg-noir/50 px-4 py-1.5 text-xs text-champagne"
              >
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function GoldButton({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="gradient-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest text-noir shadow-luxe transition-transform hover:scale-[1.03]"
    >
      {children}
    </a>
  );
}

export function OutlineButton({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-champagne transition-colors hover:bg-gold hover:text-noir"
    >
      {children}
    </a>
  );
}

export function CtaBand() {
  const { cta, contact } = useSite();
  return (
    <section className="gradient-noir relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 lg:py-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-champagne">
          <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          {cta.eyebrow}
        </p>
        <h2 className="mt-6 text-3xl leading-tight text-ivory sm:text-5xl">
          {cta.headline} <span className="text-gold-gradient">{cta.highlight}</span>?
        </h2>
        <span aria-hidden="true" className="gradient-gold mx-auto mt-6 block h-px w-16" />
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base">
          {cta.subtitle}
        </p>
        <ul className="mt-7 flex flex-wrap justify-center gap-2">
          {cta.perks.map((p) => (
            <li
              key={p}
              className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-ivory/5 px-4 py-1.5 text-xs text-cream/90"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <GoldButton href={telHref(contact.phone)}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call For Enquiry
          </GoldButton>
          <OutlineButton href={waHref(contact.whatsapp, contact.whatsappMessage)} external>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </OutlineButton>
        </div>
        <p className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-cream/10 pt-6 text-xs text-cream/70">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            {contact.shortAddress}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            {contact.openDaily}
          </span>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(contact.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-champagne underline-offset-4 hover:underline"
          >
            View Studio On Google Maps →
          </a>
        </p>
      </div>
    </section>
  );
}

export function FaqSection({
  items,
  eyebrow = "Frequently Asked Questions",
  title = "Everything You Need to Know",
  subtitle,
}: {
  items: Faq[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  const { contact } = useSite();
  return (
    <section className="section-pad bg-cream/60">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={
            subtitle ??
            "Clear answers to common questions about booking timelines, destination events, budgets, vendors and backup plans."
          }
        />
        {items.length === 0 ? (
          <EmptyState
            title="No FAQs Available"
            text="Frequently asked questions will appear here once added in the admin panel."
          />
        ) : (
          <Accordion type="single" collapsible className="mt-10 grid gap-3">
            {items.map((f) => (
              <AccordionItem
                key={f.id}
                value={f.id}
                className="rounded-2xl border border-border bg-card px-5 shadow-xs"
              >
                <AccordionTrigger className="text-left font-display text-base text-noir hover:no-underline">
                  {f.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
        <div className="mt-10 rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
          <h3 className="text-lg text-noir">Have a specific question about your event?</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Talk directly with {contact.contactPerson}.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a
              href={waHref(contact.whatsapp, contact.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
            <a
              href={telHref(contact.phone)}
              className="inline-flex items-center gap-2 rounded-full border border-gold-deep px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-gold-ink transition-colors hover:bg-gold hover:text-noir"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Direct Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-dashed border-gold/50 bg-card/70 px-6 py-12 text-center">
      <h3 className="text-xl text-noir">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

export function OfferingCard({ item }: { item: Offering }) {
  const { contact } = useSite();
  const [open, setOpen] = useState(false);
  return (
    <article className="card-luxe flex h-full flex-col p-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`View details: ${item.title}`}
          className="grid h-9 w-9 place-items-center rounded-full border border-border bg-cream text-gold-ink transition-colors hover:bg-gold hover:text-noir"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <h3 className="mt-3 text-xl text-noir">{item.title}</h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {item.description}
      </p>
      <div className="mt-4 flex justify-end border-t border-border pt-3">
        <a
          href={telHref(contact.phone)}
          className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-widest text-gold-ink hover:text-noir"
        >
          Inquire
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="rounded-3xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-noir">{item.title}</DialogTitle>
            <DialogDescription className="pt-2 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </DialogDescription>
          </DialogHeader>
          <a
            href={telHref(contact.phone)}
            className="gradient-gold inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-noir"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Inquire About {item.title}
          </a>
        </DialogContent>
      </Dialog>
    </article>
  );
}

export function FeatureCard({ item, index }: { item: Feature; index?: number }) {
  return (
    <article className="card-luxe flex h-full flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        {item.badge ? (
          <span className="rounded-full bg-cream px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-gold-ink">
            {item.badge}
          </span>
        ) : (
          <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-gold-ink">
            Vertical #{String((index ?? 0) + 1).padStart(2, "0")}
          </span>
        )}
        {index !== undefined && item.badge && (
          <span className="font-display text-2xl text-gold/70">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-xl text-noir">{item.title}</h3>
      {item.subtitle && <p className="mt-1 text-xs font-medium text-gold-ink">{item.subtitle}</p>}
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
      {item.points.length > 0 && (
        <ul className="mt-4 grid gap-2 border-t border-border pt-4 text-sm">
          {item.points.map((p) => (
            <li key={p} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap justify-center gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={
            o.value === value
              ? "rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
              : "rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground/80 transition-colors hover:border-gold hover:text-gold-ink"
          }
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
