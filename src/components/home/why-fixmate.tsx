import type { ComponentType } from "react";
import { SectionLabel } from "@/components/ui/section-label";
import {
  CalendarCheck,
  Clock,
  ShieldCheck,
  Wallet,
  type IconProps,
} from "@/components/ui/icons";

type Feature = {
  title: string;
  description: string;
  Icon: ComponentType<IconProps>;
};

const features: Feature[] = [
  {
    title: "Verified and insured",
    description:
      "National ID checked and trade skills reviewed before a profile goes live.",
    Icon: ShieldCheck,
  },
  {
    title: "Price before you commit",
    description:
      "Starting prices and visit fees are shown on every service, every time.",
    Icon: Wallet,
  },
  {
    title: "30-day repair warranty",
    description:
      "If the same fault returns, the technician comes back at no cost.",
    Icon: CalendarCheck,
  },
  {
    title: "Live status updates",
    description:
      "Know when your technician is assigned, travelling and working.",
    Icon: Clock,
  },
];

export function WhyFixmate() {
  return (
    <section
      id="why-fixmate"
      className="border-y border-line/60 bg-navy-900/80 py-20 md:py-24 lg:py-28"
    >
      <div className="container-page grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <SectionLabel>Why FixMate</SectionLabel>
          <h2 className="mt-4 max-w-md text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
            Built so you never wonder{" "}
            <span className="text-brand-soft">what happens next.</span>
          </h2>
          <p className="mt-5 max-w-md text-[13.5px] leading-7 text-muted">
            Most repair stress comes from surprises. We removed them: the price,
            the person and the progress are visible from the first tap.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-line/80 bg-navy-950/50 px-4 py-3">
            <span className="grid size-9 place-items-center rounded-lg bg-success/10 text-success">
              <ShieldCheck className="size-4.5" />
            </span>
            <div>
              <p className="text-[11.5px] font-medium text-ink">
                FixMate repair guarantee
              </p>
              <p className="mt-0.5 text-[10.5px] text-muted">
                Every booking is covered for 30 days.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {features.map(({ title, description, Icon }) => (
            <div key={title} className="group flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-brand/25 bg-brand/[0.09] text-brand-soft transition-colors group-hover:bg-brand/[0.16]">
                <Icon className="size-[18px]" />
              </span>
              <div>
                <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
                  {title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-6 text-muted">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
