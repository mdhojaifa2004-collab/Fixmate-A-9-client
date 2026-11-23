import { HeroJobCard } from "@/components/home/hero-job-card";
import { HeroSearch } from "@/components/home/hero-search";
import { BadgeCheck } from "@/components/ui/icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-[18%] size-[32rem] rounded-full bg-brand/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 size-[28rem] rounded-full bg-brand-soft/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-navy-950"
      />

      <div className="container-page relative grid items-center gap-14 py-14 sm:py-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:py-24 xl:gap-16">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-muted">
            <BadgeCheck className="size-3.5 text-brand-soft" />
            Every technician is ID-verified
          </span>

          <h1 className="mt-6 text-[clamp(2.2rem,5.4vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-ink">
            <span className="block">Repairs you can</span>
            <span className="block">trust, booked</span>
            <span className="block text-brand-soft">in minutes.</span>
          </h1>

          <p className="mt-6 max-w-[34rem] text-[15px] leading-7 text-muted sm:text-base">
            Find a verified technician for your phone, laptop, AC or fridge. See
            the price upfront, track the repair live, and pay once the job is
            done.
          </p>

          <HeroSearch />

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" />
              Same-day slots available
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-brand-soft" />
              Upfront pricing on every job
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-brand-soft" />
              30-day repair warranty
            </span>
          </div>
        </div>

        <div className="lg:pl-2">
          <HeroJobCard />
        </div>
      </div>
    </section>
  );
}
