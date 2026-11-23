import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FeaturedTechnicians } from "@/components/home/featured-technicians";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { PopularServices } from "@/components/home/popular-services";
import { ServiceCategories } from "@/components/home/service-categories";
import { StatsBand } from "@/components/home/stats-band";
import { Testimonials } from "@/components/home/testimonials";
import { WhyFixmate } from "@/components/home/why-fixmate";

export default function HomePage() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="top" className="flex-1">
        <Hero />
        <StatsBand />
        <ServiceCategories />
        <PopularServices />
        <HowItWorks />
        <FeaturedTechnicians />
        <WhyFixmate />
        <Testimonials />
        <FinalCta />
      </main>

      <SiteFooter />
    </>
  );
}
