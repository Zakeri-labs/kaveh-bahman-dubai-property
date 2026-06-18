import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { TrustMarquee } from "@/components/home/TrustMarquee";
import { InvestmentPathways } from "@/components/home/InvestmentPathways";
import { FeaturedOpportunities } from "@/components/home/FeaturedOpportunities";
import { AdvisorAuthority } from "@/components/home/AdvisorAuthority";
import { Testimonials } from "@/components/home/Testimonials";
import { LeadCapture } from "@/components/home/LeadCapture";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kaveh Bahman | Persian-Speaking Dubai Real Estate Advisor" },
      {
        name: "description",
        content:
          "Persian-speaking Dubai property advisor for luxury apartments, villas, off-plan projects, and flexible payment plans. 14Y contract expertise · MBA Finance.",
      },
      { property: "og:title", content: "Kaveh Bahman | Dubai Real Estate Advisor" },
      {
        property: "og:description",
        content:
          "Dubai property guidance for Persian-speaking buyers — off-plan, luxury, and flexible payment plans.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          name: "Kaveh Bahman | Dubai Real Estate",
          areaServed: "Dubai, United Arab Emirates",
          knowsLanguage: ["en", "fa", "ar"],
          description:
            "Persian-speaking Dubai real estate advisor specializing in off-plan, luxury, and flexible payment plan property.",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <InvestmentPathways />
      <FeaturedOpportunities />
      <AdvisorAuthority />
      <Testimonials />
      <LeadCapture />
    </>
  );
}
