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

export const Route = createFileRoute("/gallery")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQueryOptions),
  head: () =>
    pageHead(
      "Gallery — The Global Event Management Company",
      "Photos of our stages, decor, floral styling and celebrations.",
      "/gallery",
    ),
  component: Page,
});

function Page() {
  const site = useSite();
  return (
    <SiteLayout>
      <PageBanner header={site.pages.gallery} />
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Photo Gallery" title="Moments of Joy & Celebration" />
          {site.gallery.length === 0 ? (
            <EmptyState
              title="No Gallery Photos Uploaded"
              text="Photographs added via the Admin Panel will appear here automatically."
            />
          ) : (
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {site.gallery.map((g) => (
                <li key={g.id} className="card-luxe overflow-hidden">
                  <img
                    src={g.image}
                    alt={g.caption}
                    width={1280}
                    height={960}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <p className="p-3 text-sm text-noir">{g.caption}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Our Decor & Design" title="The Work Behind Every Event" />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {site.galleryHighlights.map((w) => (
              <li key={w.id}>
                <FeatureCard item={w} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
