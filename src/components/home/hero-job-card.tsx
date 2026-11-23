import { Avatar } from "@/components/ui/avatar";
import { AirVent, ArrowRight, Check, Star } from "@/components/ui/icons";

type StepState = "done" | "active" | "pending";

const steps: { label: string; meta: string; state: StepState }[] = [
  { label: "Request received", meta: "Today, 4:18 PM", state: "done" },
  {
    label: "Technician assigned",
    meta: "Rahim Uddin · ID verified",
    state: "done",
  },
  { label: "On the way", meta: "Arriving in 14 minutes", state: "active" },
  { label: "Repair in progress", meta: "Starts on arrival", state: "pending" },
  { label: "Pay after the repair", meta: "Card or cash · receipt included", state: "pending" },
];

function StepMarker({ state }: { state: StepState }) {
  if (state === "done") {
    return (
      <span className="grid size-3.5 place-items-center rounded-full bg-brand text-ink">
        <Check className="size-2.5" strokeWidth={3} />
      </span>
    );
  }

  if (state === "active") {
    return (
      <span className="grid size-3.5 place-items-center rounded-full border border-brand bg-brand/20">
        <span className="size-1.5 rounded-full bg-brand-soft" />
      </span>
    );
  }

  return (
    <span className="grid size-3.5 place-items-center rounded-full border border-line bg-navy-950">
      <span className="size-1 rounded-full bg-line" />
    </span>
  );
}

export function HeroJobCard() {
  return (
    <div className="relative mx-auto w-full max-w-[440px] lg:mr-0 lg:ml-auto">
      <div
        aria-hidden="true"
        className="absolute -inset-10 rounded-[3rem] bg-brand/[0.09] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-brand-soft/60 to-transparent"
      />

      <div className="relative overflow-hidden rounded-2xl border border-line bg-[#111a2b] shadow-[0_40px_90px_-35px_rgba(0,0,0,0.95)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_-10%,rgba(99,102,241,0.18),transparent_45%)]"
        />

        <div className="relative flex items-center justify-between gap-4 border-b border-line/80 px-5 py-3.5">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
              Booking #FM-2043
            </p>
            <p className="mt-1 text-[13px] font-medium text-ink">
              Today, 4:30 PM
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2.5 py-1 text-[10px] font-medium text-success">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-success" />
            </span>
            On the way
          </span>
        </div>

        <div className="relative p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                AC servicing
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-ink">
                Dhanmondi, Dhaka
              </h2>
              <p className="mt-1 text-[11px] text-muted">
                Split AC · Deep clean + gas check
              </p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand/20 bg-brand/10 text-brand-soft">
              <AirVent className="size-5" />
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-xl border border-line/80 bg-navy-950/55 p-3">
            <Avatar initials="RU" size="sm" tone="lavender" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-ink">
                Rahim Uddin
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted">
                <Star className="size-2.5 text-warning" />
                <span className="font-medium text-ink/90">4.9</span>
                <span aria-hidden="true">·</span>
                372 repairs
              </p>
            </div>
            <div className="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-right">
              <p className="text-[8px] uppercase tracking-[0.12em] text-muted">
                Arrives in
              </p>
              <p className="mt-0.5 text-xs font-semibold text-brand-soft">
                14 min
              </p>
            </div>
          </div>

          <ol className="mt-5 space-y-0">
            {steps.map((step, index) => (
              <li key={step.label} className="relative flex gap-3 pb-4 last:pb-0">
                {index < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-[6.5px] top-4 h-[calc(100%-10px)] w-px bg-line"
                  />
                ) : null}
                <span className="relative z-10 mt-0.5">
                  <StepMarker state={step.state} />
                </span>
                <div className="min-w-0">
                  <p
                    className={`text-[11.5px] leading-none ${
                      step.state === "pending"
                        ? "text-muted"
                        : "font-medium text-ink"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p
                    className={`mt-1.5 text-[10px] leading-none ${
                      step.state === "active"
                        ? "text-brand-soft"
                        : "text-muted"
                    }`}
                  >
                    {step.meta}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-5 flex items-end justify-between gap-4 border-t border-line/80 pt-4">
            <div>
              <p className="text-[11px] text-muted">No hidden charges</p>
              <p className="mt-1 text-[10px] text-muted">
                No visit fee if we can&apos;t fix it
              </p>
            </div>
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-[0.14em] text-muted">
                Estimated total
              </p>
              <p className="mt-0.5 text-2xl font-semibold tracking-[-0.03em] text-ink">
                ৳1,200
              </p>
            </div>
          </div>

          <a
            href="#how-it-works"
            className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-brand/30 bg-brand/10 text-[12px] font-medium text-brand-soft transition-colors hover:bg-brand/15 hover:text-ink"
          >
            Track this repair
            <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
