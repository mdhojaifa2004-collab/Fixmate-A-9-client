const stats = [
  { value: "480+", label: "ID-verified technicians" },
  { value: "18 min", label: "Average first response" },
  { value: "4.8 / 5", label: "Average repair rating" },
  { value: "30 days", label: "Warranty on every repair" },
];

export function StatsBand() {
  return (
    <section
      aria-label="FixMate platform statistics"
      className="border-y border-line/70 bg-navy-900"
    >
      <div className="container-page grid grid-cols-2 gap-y-8 py-9 sm:py-10 lg:grid-cols-4 lg:gap-y-0 lg:py-11">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex flex-col border-line/60 px-0 sm:px-7 ${
              index % 2 !== 0
                ? "border-l pl-5 sm:pl-7"
                : "pr-3 sm:pr-7"
            } ${
              index >= 2 ? "max-lg:border-t max-lg:border-line/60 max-lg:pt-6" : ""
            } ${
              index !== 0 ? "lg:border-l lg:pl-7" : ""
            }`}
          >
            <p className="text-[1.65rem] font-semibold tracking-[-0.035em] text-ink sm:text-[2rem]">
              {stat.value}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-muted sm:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
