"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ServicesHeader } from "@/components/layout/services-header";
import {
  Search, Star, MapPin, Clock, SlidersHorizontal, X,
} from "@/components/ui/icons";
import { apiGet, getApiErrorMessage } from "@/lib/api";
import { ServiceIcon } from "@/lib/service-icons";
import type {
  PublicService,
  PublicServicesResponse,
  ServiceArea,
  ServiceCategory,
} from "@/types/service";
import { formatUsd, getInitials } from "@/lib/utils";

type Category = "All" | ServiceCategory;
type Area = "All of Dhaka" | ServiceArea;
type PriceId = "any" | "u1" | "m" | "o3";
type SortKey = "pop" | "low" | "high" | "rate";

type PriceOption = {
  id: PriceId;
  label: string;
  test: (price: number) => boolean;
};

const CATEGORIES: readonly Category[] = ["All", "Phones", "Laptops", "AC and cooling", "Appliances", "TVs"];
const AREAS: readonly Area[] = ["All of Dhaka", "Dhanmondi", "Gulshan", "Mirpur", "Uttara"];
const PRICES: readonly PriceOption[] = [
  { id: "any", label: "Any price", test: () => true },
  { id: "u1", label: "Under $1,000", test: (p) => p < 1000 },
  { id: "m", label: "$1,000 to $3,000", test: (p) => p >= 1000 && p <= 3000 },
  { id: "o3", label: "Over $3,000", test: (p) => p > 3000 },
];
const SORTS: Record<SortKey, (a: PublicService, b: PublicService) => number> = {
  pop: (a, b) => (b.pop ?? 0) - (a.pop ?? 0),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  rate: (a, b) => (b.rate ?? 0) - (a.rate ?? 0),
};

type FilterButtonProps = {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  count?: number;
};

function FilterButton({ active, onClick, children, count }: FilterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-10 w-full items-center justify-between rounded-lg border px-3 text-left text-sm font-medium transition-colors ${
        active
          ? "border-[#6366F1]/45 bg-[#6366F1]/15 text-[#F8FAFC]"
          : "border-transparent text-[#94A3B8] hover:bg-[#090F1D] hover:text-[#F8FAFC]"
      }`}
    >
      {children}
      {count !== undefined && <span className="text-xs">{count}</span>}
    </button>
  );
}

function ServiceCard({ s }: { s: PublicService }) {
  const technician = s.tech || "FixMate technician";
  const serviceArea = s.serviceArea?.trim() || s.area?.trim() || "Dhaka";

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E] transition duration-200 hover:-translate-y-0.5 hover:border-[#6366F1]">
      <div className="relative grid h-32 place-items-center border-b border-[#293449] bg-[#6366F1]/10 text-[#A5B4FC]">
        <ServiceIcon category={s.cat} className="h-12 w-12" strokeWidth={1.25} />
        <span className="absolute left-3.5 top-3.5 inline-flex h-6 items-center rounded-full border border-[#6366F1]/45 bg-[#6366F1]/15 px-2.5 text-xs font-semibold text-[#A5B4FC]">
          {s.cat}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-[18px]">
        <h3 className="text-[17px] font-bold leading-snug text-[#F8FAFC]">{s.title}</h3>
        <div className="flex items-center gap-2.5 text-sm text-[#F8FAFC]">
          <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#293449] text-[11px] font-semibold text-[#A5B4FC]">
            {getInitials(technician)}
          </span>
          <span>{technician}</span>
          {typeof s.rate === "number" ? (
            <span className="ml-auto flex items-center gap-1 text-[#94A3B8]">
              <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {s.rate.toFixed(1)}
            </span>
          ) : (
            <span className="ml-auto text-[#94A3B8]">New</span>
          )}
        </div>
        <div className="flex gap-4 text-[13px] text-[#94A3B8]">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{serviceArea}</span>
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{s.time || s.estimatedDuration || "To be confirmed"}</span>
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-[#293449] pt-3.5">
          <div>
            <span className="text-xs text-[#94A3B8]">From</span>
            <div className="text-[19px] font-bold text-[#F8FAFC]">{formatUsd(s.price)}</div>
          </div>
          <Link
            href={`/services/${encodeURIComponent(s._id)}`}
            className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#6366F1] px-5 text-[15px] font-semibold text-[#F8FAFC] transition hover:brightness-110"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<Category>("All");
  const [price, setPrice] = useState<PriceId>("any");
  const [area, setArea] = useState<Area>("All of Dhaka");
  const [sort, setSort] = useState<SortKey>("pop");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [services, setServices] = useState<PublicService[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    apiGet<PublicServicesResponse>("/api/services")
      .then((response) => {
        if (!response.success || !Array.isArray(response.items)) {
          throw new Error("The services API returned an invalid response.");
        }

        const availableServices = response.items.filter(
          (service) => typeof service._id === "string" && service._id.length > 0
        );

        if (!cancelled) setServices(availableServices);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setLoadError(
            getApiErrorMessage(error, "Could not load approved services.")
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const priceTest = PRICES.find((p) => p.id === price)?.test ?? (() => true);
    return services.filter(
      (s) =>
        (cat === "All" || s.cat === cat) &&
        (area === "All of Dhaka" ||
          [s.serviceArea, s.area].some((value) =>
            value?.toLowerCase().includes(area.toLowerCase())
          )) &&
        priceTest(s.price) &&
        (!q ||
          s.title.toLowerCase().includes(q) ||
          s.tech?.toLowerCase().includes(q) ||
          s.cat.toLowerCase().includes(q))
    ).sort(SORTS[sort]);
  }, [services, query, cat, price, area, sort]);

  const reset = () => {
    setQuery(""); setCat("All"); setPrice("any"); setArea("All of Dhaka");
  };

  return (
    <div className="min-h-screen bg-[#090F1D] text-[#F8FAFC]">
      <ServicesHeader />

      {/* Page heading + search */}
      <section className="border-b border-[#293449] bg-[radial-gradient(50%_120%_at_90%_0%,rgba(99,102,241,0.16),transparent_70%)]">
        <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-12">
          <p className="mb-3 text-[13px] text-[#94A3B8]"><Link href="/">Home</Link> / Services</p>
          <h1 className="text-[clamp(30px,4vw,46px)] font-extrabold tracking-tight">Find a repair service</h1>
          <p className="mt-2.5 max-w-[520px] text-[#94A3B8]">
            Compare verified technicians by price, rating and area. Every listing shows a starting price and a 30-day warranty.
          </p>
          <div className="mt-6 flex max-w-[640px] flex-wrap gap-2.5">
            <label htmlFor="search" className="sr-only">Search services</label>
            <input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by device, fault or technician"
              className="h-11 min-w-0 flex-[1_1_280px] rounded-[10px] border border-[#293449] bg-[#090F1D] px-3.5 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-[#6366F1]"
            />
            <button type="button" className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#6366F1] px-5 font-semibold transition hover:brightness-110">
              <Search className="h-5 w-5" /> Search
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-8 px-6 pb-20 pt-10">
        {/* Mobile filter toggle */}
        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-[#293449] font-semibold lg:hidden"
        >
          {filtersOpen ? <X className="h-5 w-5" /> : <SlidersHorizontal className="h-5 w-5" />}
          {filtersOpen ? "Hide filters" : "Show filters"}
        </button>

        {/* Sidebar */}
        <aside
          aria-label="Filters"
          className={`${filtersOpen ? "grid" : "hidden"} w-full gap-6 rounded-2xl border border-[#293449] bg-[#151D2E] p-5 lg:grid lg:w-[260px] lg:flex-none`}
        >
          <div>
            <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">Category</h2>
            <div className="grid gap-0.5">
              {CATEGORIES.map((c) => (
                <FilterButton
                  key={c}
                  active={cat === c}
                  onClick={() => setCat(c)}
                  count={c === "All" ? services.length : services.filter((s) => s.cat === c).length}
                >
                  {c}
                </FilterButton>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">Price</h2>
            <div className="grid gap-0.5">
              {PRICES.map((p) => (
                <FilterButton key={p.id} active={price === p.id} onClick={() => setPrice(p.id)}>
                  {p.label}
                </FilterButton>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">Area</h2>
            <label htmlFor="area" className="sr-only">Area</label>
            <select
              id="area"
              value={area}
              onChange={(e) => setArea(e.target.value as Area)}
              className="h-11 w-full rounded-[10px] border border-[#293449] bg-[#090F1D] px-3.5 text-[#F8FAFC] focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-[#6366F1]"
            >
              {AREAS.map((a) => <option key={a}>{a}</option>)}
            </select>
          </div>

          <button
            type="button"
            onClick={reset}
            className="h-10 rounded-[10px] border border-[#293449] text-sm font-semibold transition hover:border-[#A5B4FC]"
          >
            Clear filters
          </button>
        </aside>

        {/* Results */}
        <main className="min-w-0 flex-[999_1_560px]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#94A3B8]">
              <span className="font-semibold text-[#F8FAFC]">{items.length}</span> services found
            </p>
            <div className="flex items-center gap-2.5">
              <label htmlFor="sort" className="text-sm text-[#94A3B8]">Sort by</label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-10 rounded-[10px] border border-[#293449] bg-[#151D2E] px-3.5 text-[#F8FAFC] focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-[#6366F1]"
              >
                <option value="pop">Most booked</option>
                <option value="low">Price, low to high</option>
                <option value="high">Price, high to low</option>
                <option value="rate">Top rated</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-[#293449] bg-[#151D2E] px-6 py-12 text-center text-[#94A3B8]">
              Loading approved services...
            </div>
          ) : loadError ? (
            <div role="alert" className="rounded-2xl border border-[#EF4444]/30 bg-[#151D2E] px-6 py-12 text-center text-[#EF4444]">
              {loadError}
            </div>
          ) : items.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-5">
              {items.map((s) => <ServiceCard key={s._id} s={s} />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#293449] bg-[#151D2E] px-6 py-12 text-center">
              <h3 className="text-lg font-bold">
                {services.length === 0
                  ? "No approved services are currently available"
                  : "No services match those filters"}
              </h3>
              {services.length > 0 && (
                <p className="mb-5 mt-2 text-[#94A3B8]">
                  Try a wider price range or a different category.
                </p>
              )}
              <button
                type="button"
                onClick={reset}
                className="h-11 rounded-[10px] border border-[#293449] px-5 font-semibold transition hover:border-[#A5B4FC]"
              >
                Clear filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
