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

export const Route = createFileRoute("/services")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQueryOptions),
  head: () =>
    pageHead(
      "Services — The Global Event Management Company",
      "Event management, planning, decor, venues, photography, catering and styling for every kind of celebration.",
      "/services",
    ),
  component: Page,
});

function Page() {
  const site = useSite();
  return (
    <SiteLayout>
      <PageBanner header={site.pages.services} />
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="What We Offer" title="Everything You Need for Your Event" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.services.map((s) => (
              <li key={s.id}>
                <OfferingCard item={s} />
              </li>
            ))}
          </ul>
          <h3 className="mt-14 text-2xl text-noir">Type of Events We Plan & Manage</h3>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.events.map((s) => (
              <li key={s.id}>
                <OfferingCard item={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
