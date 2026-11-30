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

export const Route = createFileRoute("/blog")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQueryOptions),
  head: () =>
    pageHead(
      "Blog & Guides — The Global Event Management Company",
      "Planning guides, decor ideas and event tips from The Global team.",
      "/blog",
    ),
  component: Page,
});

function Page() {
  const site = useSite();
  return (
    <SiteLayout>
      <PageBanner header={site.pages.blog} />
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Guides & Tips" title="Ideas, Decor Trends & Planning Tips" />
          {site.blogs.length === 0 ? (
            <EmptyState
              title="No Articles Published"
              text="Guides will appear here once created in the admin panel."
            />
          ) : (
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {site.blogs.map((b) => (
                <li key={b.id} className="card-luxe overflow-hidden">
                  <img
                    src={b.image}
                    alt=""
                    width={1600}
                    height={896}
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-5">
                    <p className="text-xs text-gold-ink">{b.date}</p>
                    <h3 className="mt-1 text-lg text-noir">{b.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{b.excerpt}</p>
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                      {b.content}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
