import { HomeMain } from "@/components/home/main";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function HomePage() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      {/* Navbar */}
      <SiteHeader />

      <main id="top" className="flex-1">
        {/* Main — every homepage section */}
        <HomeMain />
      </main>

      {/* Footer */}
      <SiteFooter />
    </>
  );
}
