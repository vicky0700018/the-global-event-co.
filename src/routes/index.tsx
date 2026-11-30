import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, pageHead } from "@/components/site/bits";
import {
  BeforeAfterSection,
  HeroSlider,
  JourneySection,
  OfferingsSection,
  StayConnected,
  StorySection,
  TestimonialsPreview,
} from "@/components/site/home";
import { SiteLayout } from "@/components/site/layout";
import { siteQueryOptions } from "@/lib/site-query";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQueryOptions),
  head: () =>
    pageHead(
      "The Global Event Management Company — Dream ✦ Plan ✦ Celebrate",
      "Luxury weddings, destination weddings, corporate events, concerts and celebrations, planned and managed by The Global.",
      "/",
    ),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <HeroSlider />
      <StorySection />
      <OfferingsSection />
      <BeforeAfterSection />
      <JourneySection />
      <TestimonialsPreview />
      <StayConnected />
      <CtaBand />
    </SiteLayout>
  );
}
