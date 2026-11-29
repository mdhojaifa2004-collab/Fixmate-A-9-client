import Link from "next/link";
import { BookingCard } from "@/components/services/booking-card";
import { Check, MapPin, ShieldCheck, Star } from "@/components/ui/icons";
import { ServiceIcon } from "@/lib/service-icons";
import { formatUsd, getInitials } from "@/lib/utils";
import type { PublicService, ServiceInfoRow } from "@/types/service";

type ServiceDetailsProps = {
  service: PublicService;
};

export function ServiceDetails({ service }: ServiceDetailsProps) {
  const technician = service.tech || "FixMate technician";
  const firstName = technician.split(" ")[0];
  const info: ServiceInfoRow[] = service.info?.length
    ? service.info
    : [
        { label: "Category", value: service.cat },
        { label: "Service area", value: service.serviceArea || "" },
        {
          label: "Estimated time",
          value: service.time || service.estimatedDuration || "",
        },
        { label: "Starting price", value: formatUsd(service.price) },
      ].filter((row) => row.value.length > 0);

  // Split the checklist into two columns, like the PDF.
  const included = service.included ?? [];
  const half = Math.ceil(included.length / 2);
  const includedLeft = included.slice(0, half);
  const includedRight = included.slice(half);
  const reviews = service.reviews ?? [];

  return (
    <main className="mx-auto max-w-[1200px] px-6 pb-20 pt-8">
      <nav aria-label="Breadcrumb" className="text-[13px] text-[#94A3B8]">
        <Link href="/" className="hover:text-[#F8FAFC]">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/services" className="hover:text-[#F8FAFC]">
          Services
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-[#F8FAFC]">{service.cat}</span>
      </nav>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* Summary: hero, tags, title, rating and description */}
        <div className="lg:col-start-1 lg:row-start-1">
          {/* Hero panel and photo placeholders */}
          <div className="grid h-[320px] place-items-center rounded-2xl border border-[#293449] bg-[radial-gradient(60%_80%_at_35%_0%,rgba(99,102,241,0.18),transparent_70%)] text-[#A5B4FC]">
            <ServiceIcon
              category={service.cat}
              className="h-16 w-16"
              strokeWidth={1.1}
            />
          </div>

          <div className="mt-3 grid grid-cols-4 gap-3" aria-hidden="true">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className={`h-[76px] rounded-lg border ${
                  item === 0
                    ? "border-[#6366F1] bg-[#6366F1]/10"
                    : "border-[#293449] bg-[#151D2E]"
                }`}
              />
            ))}
          </div>
          <p className="mt-2 text-[11px] text-[#94A3B8]">
            Placeholder panels. Replace with the technician&apos;s job photos.
          </p>

          {/* Category and warranty tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex h-6 items-center rounded-full border border-[#6366F1]/45 bg-[#6366F1]/15 px-2.5 text-xs font-semibold text-[#A5B4FC]">
              {service.cat}
            </span>
            <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 text-xs font-semibold text-[#22C55E]">
              <ShieldCheck className="h-3.5 w-3.5" />
              30-day warranty
            </span>
          </div>

          <h1 className="mt-3 text-[32px] font-extrabold leading-tight tracking-tight">
            {service.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#94A3B8]">
            {typeof service.rate === "number" ? (
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                <span className="font-semibold text-[#F8FAFC]">
                  {service.rate.toFixed(1)}
                </span>
                <span>({service.reviewCount ?? 0} reviews)</span>
              </span>
            ) : (
              <span>New service</span>
            )}
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {service.serviceArea || "Service area to be confirmed"}
            </span>
          </div>

          <p className="mt-4 max-w-[640px] text-[15px] leading-7 text-[#94A3B8]">
            {service.description}
          </p>
        </div>

        {/* On desktop the booking card sits on the right. On mobile it comes
            after the description so the booking action is easier to reach. */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <BookingCard
            price={service.price}
            time={service.time || service.estimatedDuration || "To be confirmed"}
            serviceArea={service.serviceArea || "To be confirmed"}
            serviceId={service._id}
            serviceName={service.title}
          />
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          {/* What is included */}
          {included.length > 0 && (
            <section className="mt-10">
              <h2 className="text-[22px] font-bold tracking-tight">
                What is included
              </h2>
              <div className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {[includedLeft, includedRight].map((column, index) => (
                  <ul key={index} className="space-y-3 text-sm text-[#F8FAFC]">
                    {column.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#A5B4FC]"
                          strokeWidth={2}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </section>
          )}

          {/* Repair information table */}
          <section className="mt-10">
            <h2 className="text-[22px] font-bold tracking-tight">
              Repair information
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-[#293449]">
              {info.map((row, index) => (
                <div
                  key={row.label}
                  className={`flex flex-col gap-1 px-4 py-3.5 text-sm sm:flex-row sm:items-center sm:justify-between ${
                    index > 0 ? "border-t border-[#293449]" : ""
                  }`}
                >
                  <span className="text-[#94A3B8]">{row.label}</span>
                  <span className="font-medium text-[#F8FAFC] sm:text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Technician card */}
          <section className="mt-10">
            <h2 className="text-[22px] font-bold tracking-tight">
              Your technician
            </h2>
            <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:flex-row sm:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#293449] text-lg font-semibold text-[#A5B4FC]">
                {getInitials(technician)}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold">{technician}</h3>
                <p className="mt-0.5 text-sm text-[#94A3B8]">
                  {service.techRole || "Approved service provider"}
                  {service.techExperience ? `, ${service.techExperience}` : ""}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#293449] px-2.5 py-1 text-[11px] text-[#94A3B8]">
                    Approved listing
                  </span>
                  {typeof service.pop === "number" && (
                    <span className="rounded-full border border-[#293449] px-2.5 py-1 text-[11px] text-[#94A3B8]">
                      {service.pop} repairs
                    </span>
                  )}
                  {service.techReply && (
                    <span className="rounded-full border border-[#293449] px-2.5 py-1 text-[11px] text-[#94A3B8]">
                      {service.techReply}
                    </span>
                  )}
                </div>
              </div>
              <Link
                href="/services"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-[10px] border border-[#293449] px-4 text-sm font-semibold transition hover:border-[#A5B4FC]"
              >
                More from {firstName}
              </Link>
            </div>
          </section>

          {/* Reviews */}
          <section className="mt-10">
            <h2 className="text-[22px] font-bold tracking-tight">Reviews</h2>
            {reviews.length > 0 ? (
              <div className="mt-4 grid gap-3">
                {reviews.map((review) => (
                <article
                  key={`${review.name}-${review.date}`}
                  className="rounded-xl border border-[#293449] bg-[#151D2E] p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#293449] text-[11px] font-semibold text-[#A5B4FC]">
                      {review.initials}
                    </span>
                    <span className="text-sm font-semibold">{review.name}</span>
                    <span className="ml-auto text-xs text-[#94A3B8]">
                      {review.date}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#94A3B8]">
                    {review.text}
                  </p>
                </article>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-[#94A3B8]">No reviews yet.</p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
