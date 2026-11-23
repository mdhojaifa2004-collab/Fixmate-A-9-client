import type { ComponentType } from "react";
import { SectionLabel } from "@/components/ui/section-label";
import {
  AirVent,
  ArrowUpRight,
  CookingPot,
  Laptop,
  Refrigerator,
  Router,
  Smartphone,
  Tv,
  WashingMachine,
  type IconProps,
} from "@/components/ui/icons";

type Category = {
  title: string;
  count: string;
  Icon: ComponentType<IconProps>;
};

const categories: Category[] = [
  { title: "Phones & tablets", count: "96 technicians", Icon: Smartphone },
  { title: "Laptops & PCs", count: "74 technicians", Icon: Laptop },
  { title: "AC & cooling", count: "63 technicians", Icon: AirVent },
  { title: "Refrigerators", count: "41 technicians", Icon: Refrigerator },
  { title: "Washing machines", count: "38 technicians", Icon: WashingMachine },
  { title: "TVs & displays", count: "29 technicians", Icon: Tv },
  { title: "Kitchen appliances", count: "34 technicians", Icon: CookingPot },
  { title: "Routers & networking", count: "24 technicians", Icon: Router },
];

export function ServiceCategories() {
  return (
    <section id="services" className="relative py-20 md:py-24 lg:py-28">
      <div className="container-page">
        <SectionLabel>Categories</SectionLabel>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-xl text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
            What do you need repaired?
          </h2>
          <p className="max-w-xs text-[13px] leading-6 text-muted">
            Pick a category to compare vetted local technicians and upfront
            starting prices.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {categories.map(({ title, count, Icon }) => (
            <a
              key={title}
              href="#popular-services"
              className="group relative flex flex-col items-start gap-3 overflow-hidden rounded-xl border border-line/80 bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/45 hover:bg-surface-2 sm:flex-row sm:items-center sm:gap-3.5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              />
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-brand/15 bg-brand/[0.08] text-brand-soft transition-colors group-hover:bg-brand/[0.14]">
                <Icon className="size-[19px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12.5px] font-medium leading-snug text-ink sm:truncate sm:text-[13px]">
                  {title}
                </span>
                <span className="mt-1 block text-[10.5px] text-muted">
                  {count}
                </span>
              </span>
              <ArrowUpRight className="absolute right-3.5 top-3.5 size-3.5 shrink-0 text-muted/50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-soft sm:static sm:size-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
