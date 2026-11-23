import type { ComponentType } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import {
  AirVent,
  ArrowRight,
  Check,
  Laptop,
  Smartphone,
  Star,
  type IconProps,
} from "@/components/ui/icons";

type Service = {
  category: string;
  title: string;
  technician: string;
  initials: string;
  rating: string;
  reviews: string;
  price: string;
  Icon: ComponentType<IconProps>;
  panel: string;
  badge?: string;
};

const services: Service[] = [
  {
    category: "Phones & tablets",
    title: "Screen replacement — iPhone & Android",
    technician: "Tanvir Hossain",
    initials: "TH",
    rating: "4.9",
    reviews: "198",
    price: "$3,50",
    Icon: Smartphone,
    panel: "from-[#232752] via-[#18203a] to-[#131b2e]",
    badge: "Most booked",
  },
  {
    category: "AC & cooling",
    title: "AC servicing and gas refill",
    technician: "Rahim Uddin",
    initials: "RU",
    rating: "4.9",
    reviews: "372",
    price: "$1,20",
    Icon: AirVent,
    panel: "from-[#1b2a3f] via-[#172133] to-[#131b2e]",
  },
  {
    category: "Laptops & PCs",
    title: "Laptop diagnostics and repair",
    technician: "Nurul Jahan",
    initials: "NJ",
    rating: "4.8",
    reviews: "241",
    price: "$60",
    Icon: Laptop,
    panel: "from-[#202544] via-[#171f35] to-[#131b2e]",
  },
];

export function PopularServices() {
  return (
    <section
      id="popular-services"
      className="relative border-t border-line/40 py-20 md:py-24 lg:py-28"
    >
      <div className="container-page">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel>Popular right now</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Most booked repairs
            </h2>
          </div>
          <Button href="#services" variant="outline" size="sm">
            View all services
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {services.map((service) => {
            const {
              category,
              title,
              technician,
              initials,
              rating,
              reviews,
              price,
              Icon,
              panel,
              badge,
            } = service;

            return (
              <article
                key={title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line/80 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_30px_60px_-35px_rgba(0,0,0,0.9)]"
              >
                <div
                  className={`relative h-44 overflow-hidden border-b border-line/60 bg-gradient-to-br ${panel}`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-line-grid opacity-40 [mask-image:radial-gradient(circle_at_50%_45%,black,transparent_78%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-14 size-44 rounded-full border border-white/[0.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -right-2 top-2 size-24 rounded-full border border-white/[0.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-16 -left-10 size-40 rounded-full bg-brand/10 blur-3xl"
                  />

                  {badge ? (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/15 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-brand-soft backdrop-blur">
                      <Star className="size-2.5" />
                      {badge}
                    </span>
                  ) : null}

                  <div className="absolute inset-0 grid place-items-center">
                    <span className="relative grid size-[76px] place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-brand-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon className="size-8" strokeWidth={1.5} />
                      <span className="absolute -bottom-1.5 -right-1.5 grid size-6 place-items-center rounded-full border border-line bg-navy-950 text-success">
                        <Check className="size-3" strokeWidth={2.5} />
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-brand-soft">
                    {category}
                  </p>
                  <h3 className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                    {title}
                  </h3>

                  <div className="mt-4 mb-5 flex items-center gap-2.5">
                    <Avatar initials={initials} size="sm" tone="slate" />
                    <div className="min-w-0">
                      <p className="truncate text-[11.5px] font-medium text-ink/90">
                        {technician}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted">
                        <Star className="size-2.5 text-warning" />
                        <span className="font-medium text-ink/80">{rating}</span>
                        <span aria-hidden="true">·</span>
                        {reviews} reviews
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-3 border-t border-line/70 pt-4">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.14em] text-muted">
                        From
                      </p>
                      <p className="mt-0.5 text-lg font-semibold tracking-[-0.02em] text-ink">
                        {price}
                      </p>
                    </div>
                    <Button href="#final-cta" size="sm">
                      Book now
                      <ArrowRight className="size-3.5" />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
