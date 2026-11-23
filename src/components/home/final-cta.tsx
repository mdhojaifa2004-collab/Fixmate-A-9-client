import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "@/components/ui/icons";

export function FinalCta() {
  return (
    <section id="final-cta" className="pb-20 pt-4 md:pb-24 lg:pb-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-brand/20 bg-gradient-to-b from-surface to-navy-900 px-5 py-12 text-center shadow-[0_40px_120px_-50px_rgba(99,102,241,0.5)] sm:px-12 sm:py-14 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-line-grid opacity-30 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 size-56 rounded-full bg-brand-soft/10 blur-[90px]"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-brand-soft">
              <Sparkles className="size-3" />
              Same-day slots open today
            </span>

            <h2 className="mt-6 text-[clamp(1.8rem,4.8vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-ink">
              <span className="block">Something broken?</span>
              <span className="block text-brand-soft">
                Get it booked tonight.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-[13.5px] leading-7 text-muted">
              Describe the problem and compare verified technicians near you.
              No payment until the repair is done.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="#services" size="lg" className="w-full sm:w-auto">
                Find a technician
                <ArrowRight className="size-4" />
              </Button>
              <Button
                href="/become-a-technician"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Join as a technician
              </Button>
            </div>

            <p className="mt-5 text-[10.5px] text-muted">
              Free cancellation up to 1 hour before your slot.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
