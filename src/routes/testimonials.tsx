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
import { useState } from "react";
import { ReviewDialog, TestimonialCard } from "@/components/site/testimonials";

export const Route = createFileRoute("/testimonials")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQueryOptions),
  head: () =>
    pageHead(
      "Testimonials — The Global Event Management Company",
      "Stories from clients and families who celebrated with The Global.",
      "/testimonials",
    ),
  component: Page,
});

function Page() {
  const site = useSite();
  const [open, setOpen] = useState(false);
  return (
    <SiteLayout>
      <PageBanner header={site.pages.testimonials} />
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Words of Gratitude" title="Real Events. Lasting Memories." />
          {site.testimonials.length === 0 ? (
            <EmptyState
              title="0 Testimonials Yet"
              text="Be the first to share your celebration with The Global."
            />
          ) : (
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {site.testimonials.map((t) => (
                <li key={t.id}>
                  <TestimonialCard item={t} />
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="gradient-gold rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest text-noir"
            >
              Submit Your Review
            </button>
          </div>
          <ReviewDialog open={open} onOpenChange={setOpen} />
        </div>
      </section>
      <FaqSection
        items={site.faq.filter((f) => f.category === "testimonials")}
        eyebrow="Review Guidelines"
      />
    </SiteLayout>
  );
}
