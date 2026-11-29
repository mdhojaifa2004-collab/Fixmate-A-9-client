
import { HomeMain } from "@/components/home/main";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

type HomePageProps = {
  searchParams: Promise<{
    canceled?: string;
  }>;
};

export default async function HomePage({
  searchParams,
}: HomePageProps) {
  const { canceled } = await searchParams;

  if (canceled) {
    console.log(
      "Order canceled -- continue to shop around and check out when you're ready."
    );
  }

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
        {/* Stripe Payment Cancel Message */}
        {canceled && (
          <div className="mx-auto mt-6 max-w-4xl rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-center text-sm text-amber-600">
            Your payment was canceled. You can continue browsing services.
          </div>
        )}

        {/* Main — every homepage section */}
        <HomeMain />
      </main>

      {/* Footer */}
      <SiteFooter />
    </>
  );
}
