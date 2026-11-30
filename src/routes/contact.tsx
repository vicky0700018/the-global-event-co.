import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/layout";
import { siteQueryOptions, useSite } from "@/lib/site-query";
import { CtaBand, EmptyState, FaqSection, FeatureCard, OfferingCard, PageBanner, SectionHeading, pageHead } from "@/components/site/bits";
import { telHref, waHref } from "@/lib/site-query";

export const Route = createFileRoute("/contact")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQueryOptions),
  head: () => pageHead("Contact Us — The Global Event Management Company", "Call, WhatsApp or email The Global Event Management Company to plan your celebration.", "/contact"),
  component: Page,
});

function Page() {
  const site = useSite();
  return (
    <SiteLayout>
      <PageBanner header={site.pages.contact} />
      <section className="section-pad"><div className="mx-auto max-w-6xl px-5 sm:px-8"><SectionHeading eyebrow="Direct Enquiries" title="Book Your Consultation" /><ul className="mx-auto mt-10 grid max-w-3xl gap-4 text-center sm:grid-cols-3"><li className="card-luxe p-5"><p className="eyebrow">Phone</p><a href={telHref(site.contact.phone)} className="mt-2 block text-noir">{site.contact.phone}</a></li><li className="card-luxe p-5"><p className="eyebrow">WhatsApp</p><a href={waHref(site.contact.whatsapp, site.contact.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="mt-2 block text-noir">Chat with us</a></li><li className="card-luxe p-5"><p className="eyebrow">Email</p><a href={\`mailto:\${site.contact.email}\`} className="mt-2 block break-all text-noir">{site.contact.email}</a></li></ul></div></section>
      <FaqSection items={site.faq.filter((f) => f.category === "general")} />
    </SiteLayout>
  );
}
