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
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/portfolio")({
  validateSearch: (s: Record<string, unknown>): { cat?: string } => {
    const c = s["cat"];
    return typeof c === "string" ? { cat: c } : {};
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQueryOptions),
  head: () =>
    pageHead(
      "Portfolio — The Global Event Management Company",
      "Selected weddings, corporate events, concerts and celebrations by The Global.",
      "/portfolio",
    ),
  component: Page,
});

function Page() {
  const site = useSite();
  const { cat } = Route.useSearch();
  const items = cat ? site.portfolio.filter((p) => p.category === cat) : site.portfolio;
  return (
    <SiteLayout>
      <PageBanner header={site.pages.portfolio} />
      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Our Signature Works" title="Moments of Grandeur & Intimacy" />
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            <li>
              <Link
                to="/portfolio"
                className="rounded-full border border-border bg-card px-4 py-2 text-xs"
              >
                All
              </Link>
            </li>
            {site.portfolioCategories.map((c) => (
              <li key={c.id}>
                <Link
                  to="/portfolio"
                  search={{ cat: c.slug }}
                  className={
                    c.slug === cat
                      ? "rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
                      : "rounded-full border border-border bg-card px-4 py-2 text-xs"
                  }
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
          {items.length === 0 ? (
            <EmptyState
              title="No Projects Here Yet"
              text="Projects added in the admin panel will appear here."
            />
          ) : (
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <li key={p.id} className="card-luxe overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    width={1600}
                    height={896}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-lg text-noir">{p.title}</h3>
                    <p className="text-xs text-gold-ink">{p.location}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
