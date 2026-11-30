import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/layout";
import { siteQueryOptions, useSite } from "@/lib/site-query";
import {
  CtaBand,
  EmptyState,
  FaqSection,
  FeatureCard,
  OfferingCard,
  PageBanner,
  SectionHeading,
  pageHead,
} from "@/components/site/bits";

export const Route = createFileRoute("/about")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQueryOptions),
  head: () =>
    pageHead(
      "About Us — The Global Event Management Company",
      "Our story, leadership, vision and how The Global plans and manages every celebration.",
      "/about",
    ),
  component: Page,
});

function Page() {
  const site = useSite();
  return (
    <SiteLayout>
      <PageBanner header={site.pages.about} />
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Leadership" title="The People Behind Every Celebration" />
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {site.leadership.map((l) => (
              <li key={l.id} className="card-luxe overflow-hidden">
                <img
                  src={l.image}
                  alt=""
                  width={1600}
                  height={896}
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
                <div className="p-6">
                  <p className="eyebrow">{l.eyebrow}</p>
                  <h3 className="mt-2 text-xl text-noir">{l.name}</h3>
                  <p className="text-xs text-gold-ink">{l.role}</p>
                  <p className="mt-3 font-display italic text-noir">“{l.quote}”</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{l.story}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Why Choose Us" title="Why The Global" />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {site.why.map((w, i) => (
              <li key={w.id}>
                <FeatureCard item={w} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Management Verticals" title="Everything We Take Care Of" />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {site.verticals.map((w, i) => (
              <li key={w.id}>
                <FeatureCard item={w} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
