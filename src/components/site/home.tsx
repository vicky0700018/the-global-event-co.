import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Compass,
  Globe,
  Hammer,
  HeartHandshake,
  Instagram,
  MessageCircle,
  MessagesSquare,
  Palette,
  PartyPopper,
  Pause,
  Play,
} from "lucide-react";
import { useSite, waHref } from "@/lib/site-query";
import { EmptyState, FilterPills, OfferingCard, SectionHeading } from "./bits";
import { TestimonialCard } from "./testimonials";

export function HeroSlider() {
  const { slides, hero, brand } = useSite();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = slides.length;

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || count < 2) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % count),
      Math.max(2500, hero.slideInterval),
    );
    return () => clearInterval(id);
  }, [playing, count, hero.slideInterval]);

  if (count === 0) return null;
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${brand.name} highlights`}
      className="relative bg-noir"
    >
      <h1 className="sr-only">
        {brand.name} — {brand.tagline}
      </h1>
      <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9] lg:max-h-[78vh]">
        {slides.map((s, i) => (
          <img
            key={s.id}
            src={s.image}
            alt={s.alt}
            width={1600}
            height={896}
            {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
            aria-hidden={i !== index}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-noir/70 to-transparent" />
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-gold/50 bg-noir/60 text-champagne backdrop-blur-sm transition-colors hover:bg-gold hover:text-noir sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-gold/50 bg-noir/60 text-champagne backdrop-blur-sm transition-colors hover:bg-gold hover:text-noir sm:right-6"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1.5 rounded-full bg-noir/55 px-3 py-2 backdrop-blur-sm">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show slide ${i + 1} of ${count}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-1.5 bg-cream/60"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="grid h-8 w-8 place-items-center rounded-full bg-noir/55 text-champagne backdrop-blur-sm hover:bg-gold hover:text-noir"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </section>
  );
}

export function StorySection() {
  const { homeStory: s, pillars } = useSite();
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="grid gap-6">
            <div className="card-luxe overflow-hidden">
              <div className="grid place-items-center bg-logo-cream p-6">
                <img
                  src={s.image}
                  alt="The Global Event Management Company logo"
                  width={1000}
                  height={339}
                  loading="lazy"
                  className="h-auto max-h-56 w-full object-contain"
                />
              </div>
              <div className="border-t border-border p-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold-ink">
                  {s.badge}
                </p>
                <p className="mt-2 font-display text-xl italic text-noir">{s.quote}</p>
                <p className="mt-1 text-sm font-semibold text-gold-ink">{s.quoteAuthor}</p>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="card-luxe p-5">
                <Compass className="h-6 w-6 text-gold-deep" aria-hidden="true" />
                <h3 className="mt-3 text-lg text-noir">{s.feature1Title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.feature1Text}
                </p>
              </div>
              <div className="card-luxe p-5">
                <HeartHandshake className="h-6 w-6 text-gold-deep" aria-hidden="true" />
                <h3 className="mt-3 text-lg text-noir">{s.feature2Title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.feature2Text}
                </p>
              </div>
            </div>
          </div>
          <div className="grid content-start gap-6">
            <div className="card-luxe p-6">
              <h3 className="text-2xl text-noir">{s.storyHeading}</h3>
              <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                {s.storyText}
              </p>
              <Link
                to="/about"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-ink hover:text-noir"
              >
                Read Full Story <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="mt-6 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold-ink">
                    {s.missionLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.missionText}
                  </p>
                </div>
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold-ink">
                    {s.visionLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.visionText}
                  </p>
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow">{s.pillarsHeading}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {pillars.map((p) => (
                  <div key={p.id} className="card-luxe p-4">
                    <CircleCheck className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                    <h4 className="mt-2 text-base text-noir">{p.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OfferingsSection() {
  const { services, events } = useSite();
  return (
    <section className="section-pad bg-cream/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Services & Events"
          title="Complete Planning for Every Celebration"
          subtitle="Explore our complete range of event planning services, custom decor, destination management and production."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((item) => (
            <li key={item.id}>
              <OfferingCard item={item} />
            </li>
          ))}
        </ul>
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 border-t border-border pt-10">
          <div className="min-w-0">
            <p className="eyebrow">Celebrations & Occasions</p>
            <h3 className="mt-2 text-2xl text-noir">Type of Events We Plan & Manage</h3>
          </div>
          <Link
            to="/services"
            className="gradient-gold inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-widest text-noir"
          >
            View All Events ({events.length}){" "}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((item) => (
            <li key={item.id}>
              <OfferingCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Mode = "slider" | "before" | "after";

export function BeforeAfterSection() {
  const { beforeAfter: b, beforeAfterStats, brand } = useSite();
  const [mode, setMode] = useState<Mode>("slider");
  const [pos, setPos] = useState(50);
  const split = mode === "before" ? 100 : mode === "after" ? 0 : pos;
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading eyebrow={b.eyebrow} title={b.title} subtitle={b.subtitle} />
        <div className="mt-8">
          <FilterPills<Mode>
            label="Comparison view"
            value={mode}
            onChange={setMode}
            options={[
              { value: "slider", label: "Interactive Slider" },
              { value: "before", label: "Before Setup" },
              { value: "after", label: `After ${brand.short} Setup` },
            ]}
          />
        </div>
        <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl border border-gold/40 shadow-luxe sm:aspect-[2/1]">
          <img
            src={b.after}
            alt="After: decorated celebration stage"
            width={1600}
            height={896}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={b.before}
            alt="Before: empty venue space"
            width={1600}
            height={896}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          />
          {mode === "slider" && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-gold"
                style={{ left: `${pos}%` }}
              >
                <span className="gradient-gold absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-noir/40 text-noir shadow-luxe">
                  <ArrowLeftRight className="h-4 w-4" />
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label="Drag to compare before and after"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </>
          )}
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {beforeAfterStats.map((s, i) => (
            <li key={s.id} className="card-luxe px-4 py-4 text-center">
              <p
                className={`font-display text-lg font-semibold ${i % 2 === 0 ? "text-noir" : "text-gold-ink"}`}
              >
                {s.value}
              </p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                {s.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEP_ICONS = [MessagesSquare, CalendarCheck, Palette, Hammer, PartyPopper];

export function JourneySection() {
  const { process } = useSite();
  return (
    <section className="section-pad bg-cream/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Celebration Journey"
          title="From First Meeting to Last Meeting"
          subtitle="A clear, stress-free planning process so you can enjoy every moment leading up to the day."
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((step, i) => {
            const Icon = STEP_ICONS[i % STEP_ICONS.length] ?? MessagesSquare;
            return (
              <li key={step.id} className="card-luxe p-5 text-center">
                <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary text-gold">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                  <span className="gradient-gold absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full text-[0.6rem] font-bold text-noir">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <h3 className="mt-4 text-lg text-noir">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{step.text}</p>
                <p className="mt-3 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold-ink">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function TestimonialsPreview() {
  const { testimonials, brand } = useSite();
  const featured = testimonials.filter((t) => t.featured).slice(0, 4);
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Words of Gratitude"
          title="Real Stories from Happy Families"
          subtitle={`See what clients and their families say about trusting ${brand.short} to design and manage their special day.`}
        />
        {featured.length === 0 ? (
          <EmptyState
            title="No Featured Testimonials Selected"
            text="Select client stories in the Admin Panel by ticking “Show on Homepage” to feature them here."
          />
        ) : (
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((t) => (
              <li key={t.id}>
                <TestimonialCard item={t} />
              </li>
            ))}
          </ul>
        )}
        <div className="mt-10 text-center">
          <Link
            to="/testimonials"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Read All Reviews & Stories <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function StayConnected() {
  const { contact } = useSite();
  const cards = [
    {
      top: "Follow on",
      label: "Instagram",
      icon: Instagram,
      href: contact.instagram,
      external: true,
    },
    {
      top: "Chat directly on",
      label: "WhatsApp",
      icon: MessageCircle,
      href: waHref(contact.whatsapp, contact.whatsappMessage),
      external: true,
    },
  ];
  const cardClass =
    "card-luxe grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-full px-5 py-3 text-left";
  return (
    <section className="section-pad border-t border-border bg-cream/60">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Connect & Celebrate With Us"
          title="Stay Connected & Plan Your Celebration"
          subtitle="Explore our event highlights on Instagram, browse our complete services online, or chat directly with our team on WhatsApp."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          <li>
            <a
              href={cards[0]!.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cardClass}
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-gold">
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.6rem] font-semibold uppercase tracking-widest text-muted-foreground">
                  Follow on
                </span>
                <span className="block truncate font-display text-base text-noir">Instagram</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
            </a>
          </li>
          <li>
            <Link to="/services" className={cardClass}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-gold">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.6rem] font-semibold uppercase tracking-widest text-muted-foreground">
                  Explore full
                </span>
                <span className="block truncate font-display text-base text-noir">
                  Services & Events
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
            </Link>
          </li>
          <li>
            <a
              href={cards[1]!.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cardClass}
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-gold">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.6rem] font-semibold uppercase tracking-widest text-muted-foreground">
                  Chat directly on
                </span>
                <span className="block truncate font-display text-base text-noir">WhatsApp</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
