import { Avatar } from "@/components/ui/avatar";
import { SectionLabel } from "@/components/ui/section-label";
import { Stars } from "@/components/ui/stars";
import { BadgeCheck } from "@/components/ui/icons";

const technicians = [
  {
    name: "Rahim Uddin",
    initials: "RU",
    specialty: "AC & cooling",
    description:
      "Split and window AC installation, gas refill, compressor repair and deep cleaning.",
    rating: 4.9,
    jobs: "372 repairs",
    tone: "indigo" as const,
  },
  {
    name: "Nurul Jahan",
    initials: "NJ",
    specialty: "Laptops & PCs",
    description:
      "Laptop motherboard, SSD upgrades, data recovery and Windows diagnostics.",
    rating: 4.8,
    jobs: "241 repairs",
    tone: "lavender" as const,
  },
  {
    name: "Tanvir Hossain",
    initials: "TH",
    specialty: "Phones & tablets",
    description:
      "Phone screens, batteries, charging ports and water-damage assessment.",
    rating: 4.9,
    jobs: "405 repairs",
    tone: "slate" as const,
  },
  {
    name: "Farhana Akter",
    initials: "FA",
    specialty: "Home appliances",
    description:
      "Fridge cooling faults, washing machine motors and kitchen appliance repair.",
    rating: 4.7,
    jobs: "178 repairs",
    tone: "indigo" as const,
  },
];

export function FeaturedTechnicians() {
  return (
    <section id="technicians" className="py-20 md:py-24 lg:py-28">
      <div className="container-page">
        <SectionLabel>Featured technicians</SectionLabel>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-3xl text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
            People who fix things for a living
          </h2>
          <p className="max-w-xs text-[13px] leading-6 text-muted">
            Every profile is checked against national ID and trade experience
            before it goes live.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {technicians.map((technician) => (
            <article
              key={technician.name}
              className="group flex flex-col rounded-2xl border border-line/80 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-surface-2"
            >
              <div className="flex items-center gap-3">
                <Avatar
                  initials={technician.initials}
                  tone={technician.tone}
                  size="lg"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-[13.5px] font-semibold text-ink">
                    {technician.name}
                  </h3>
                  <p className="mt-0.5 text-[10.5px] text-muted">
                    {technician.specialty}
                  </p>
                </div>
                <BadgeCheck
                  className="size-4 shrink-0 text-brand-soft/70"
                  aria-label="Verified technician"
                />
              </div>

              <p className="mt-4 text-[11.5px] leading-5 text-muted">
                {technician.description}
              </p>

              <div aria-hidden="true" className="flex-1" />
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-line/70 pt-4">
                <div className="flex items-center gap-1.5">
                  <Stars rating={technician.rating} />
                  <span className="text-[11px] font-medium text-ink/90">
                    {technician.rating}
                  </span>
                </div>
                <p className="text-[10px] text-muted">{technician.jobs}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
