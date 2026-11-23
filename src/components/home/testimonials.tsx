import { Avatar } from "@/components/ui/avatar";
import { SectionLabel } from "@/components/ui/section-label";
import { Stars } from "@/components/ui/stars";

const testimonials = [
  {
    quote:
      "My AC was warming a room in Dhaka heat. Rahim arrived in 20 minutes, quoted the refill and had it cold before lunch.",
    name: "Sadia Akter",
    initials: "SA",
    service: "AC servicing · Dhanmondi",
    tone: "lavender" as const,
  },
  {
    quote:
      "I could see the screen price and the technician reviews before booking. No haggling at the door, no surprise fee.",
    name: "Mahfuz Karim",
    initials: "MK",
    service: "Phone screen · Mirpur",
    tone: "slate" as const,
  },
  {
    quote:
      "Laptop wouldn't boot. Nurul found a failing SSD, replaced it and kept my files. Warranty came with the receipt.",
    name: "Imran Rashid",
    initials: "IR",
    service: "Laptop repair · Uttara",
    tone: "indigo" as const,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-24 lg:py-28">
      <div className="container-page">
        <SectionLabel>Customer stories</SectionLabel>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-xl text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
            Fixed, and nothing to chase
          </h2>
          <p className="max-w-xs text-[13px] leading-6 text-muted">
            Real feedback from customers who booked through FixMate.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line/80 bg-surface p-6 transition-colors hover:border-brand/35"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-8 select-none font-serif text-[7rem] leading-none text-brand/[0.09]"
              >
                &ldquo;
              </span>
              <Stars rating={5} size="md" />
              <blockquote className="mt-4 flex-1 text-[13px] leading-7 text-ink/85">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line/70 pt-4">
                <Avatar
                  initials={testimonial.initials}
                  tone={testimonial.tone}
                  size="sm"
                />
                <div>
                  <p className="text-[12px] font-medium text-ink">
                    {testimonial.name}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted">
                    {testimonial.service}
                  </p>
                </div>
                <span className="ml-auto rounded-full border border-success/20 bg-success/[0.07] px-2 py-1 text-[8.5px] font-medium uppercase tracking-[0.1em] text-success">
                  Verified
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
