import { SectionLabel } from "@/components/ui/section-label";

const steps = [
  {
    number: "01",
    title: "Describe the problem",
    description:
      "Search by device or symptom and filter by area, price and rating.",
  },
  {
    number: "02",
    title: "Pick a technician",
    description:
      "Compare verified profiles, real reviews and a clear starting price.",
  },
  {
    number: "03",
    title: "Track the repair",
    description:
      "Follow assignment, travel and repair progress from your dashboard.",
  },
  {
    number: "04",
    title: "Pay when it's fixed",
    description:
      "Approve the work, pay securely and keep the receipt and warranty.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-line/60 bg-navy-900/80 py-20 md:py-24 lg:py-28"
    >
      <div className="container-page">
        <SectionLabel>How it works</SectionLabel>
        <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
          From broken to booked in four steps
        </h2>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.number} className="relative">
              <div className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full border border-brand/30 bg-brand/10 text-[10px] font-semibold text-brand-soft">
                  {step.number}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-line to-transparent"
                />
              </div>
              <h3 className="mt-5 text-[15px] font-semibold tracking-[-0.01em] text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[12.5px] leading-6 text-muted">
                {step.description}
              </p>
              <span
                aria-hidden="true"
                className={`absolute -bottom-5 left-0 h-px w-full bg-line/40 sm:hidden ${
                  index === steps.length - 1 ? "hidden" : ""
                }`}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
