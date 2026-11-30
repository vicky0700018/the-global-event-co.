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

export const Route = createFileRoute("/packages")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQueryOptions),
  head: () =>
    pageHead(
      "Packages & Pricing — The Global Event Management Company",
      "Event planning packages with clear, honest pricing.",
      "/packages",
    ),
  component: Page,
});

function Page() {
  const site = useSite();
  return (
    <SiteLayout>
      <PageBanner header={site.pages.packages} />
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Clear Pricing" title="Event Planning Packages" />
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {site.packages.map((p) => (
              <li
                key={p.id}
                className={
                  p.featured ? "rounded-3xl bg-primary p-7 text-cream shadow-luxe" : "card-luxe p-7"
                }
              >
                <p className="eyebrow text-gold">{p.tag}</p>
                <h3
                  className={
                    p.featured ? "mt-2 text-2xl text-champagne" : "mt-2 text-2xl text-noir"
                  }
                >
                  {p.name}
                </h3>
                <p className="mt-1 font-display text-lg text-gold">{p.price}</p>
                <ul className="mt-5 grid gap-2 text-sm">
                  {p.features.map((f) => (
                    <li key={f}>✦ {f}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FaqSection items={site.faq.filter((f) => f.category === "general")} />
    </SiteLayout>
  );
}
