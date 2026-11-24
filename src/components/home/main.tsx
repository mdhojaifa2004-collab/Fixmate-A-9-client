"use client";

// FixMate homepage — Navbar, Main and Footer are the only homepage components.

import type { ComponentType } from "react";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { IconProps } from "@/components/ui/icons";
import {
  AirVent,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  Clock,
  CookingPot,
  Laptop,
  Refrigerator,
  Router,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Tv,
  Wallet,
  WashingMachine,
} from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { Stars } from "@/components/ui/stars";
import { apiGet } from "@/lib/api";

const popularSearches = [
  "Cracked screen",
  "AC not cooling",
  "Laptop won't boot",
];

type ConnectionMessage = {
  success: boolean;
  message: string;
};

const stats = [
  { value: "480+", label: "ID-verified technicians" },
  { value: "18 min", label: "Average first response" },
  { value: "4.8 / 5", label: "Average repair rating" },
  { value: "30 days", label: "Warranty on every repair" },
];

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

const howItWorksSteps = [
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

export function HomeMain() {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("Loading...");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    document
      .getElementById("popular-services")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  useEffect(() => {
    let cancelled = false;

    apiGet<ConnectionMessage>("/api/message")
      .then((data) => {
        if (!cancelled) setMessage(data.message);
      })
      .catch((error: unknown) => {
        console.error("Backend connection error:", error);

        if (!cancelled) {
          setMessage("Backend connection failed!");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 left-[18%] size-[32rem] rounded-full bg-brand/15 blur-[130px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-24 size-[28rem] rounded-full bg-brand-soft/[0.07] blur-[120px]"
        />

        <div className="container-page relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">
          {/* Left Hero Content */}
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-brand-soft">
              <span className="size-1.5 rounded-full bg-success" />
              Trusted device repair platform
            </div>

            <h1 className="mt-6 text-[clamp(2.5rem,6vw,4.7rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-ink">
              Your repair.
              <span className="block text-brand-soft">
                Our responsibility.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Find verified technicians for your devices and home appliances.
              Compare services, know the price upfront and track your repair
              from booking to completion.
            </p>

            {/* Search Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex max-w-xl flex-col gap-2 rounded-2xl border border-line bg-surface p-2 shadow-[0_24px_70px_-35px_rgba(0,0,0,0.9)] sm:flex-row"
            >
              <label className="flex min-w-0 flex-1 items-center gap-3 px-3">
                <Search className="size-5 shrink-0 text-muted" />

                <span className="sr-only">Search repair service</span>

                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="What do you need repaired?"
                  className="h-11 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
                />
              </label>

              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
              >
                Search services
                <ArrowRight className="size-4" />
              </button>
            </form>

            {/* Popular Searches */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-muted">
              <span className="mr-1">Popular:</span>

              {popularSearches.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setQuery(item);

                    document
                      .getElementById("popular-services")
                      ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                  }}
                  className="rounded-full border border-line bg-navy-900/70 px-3 py-1.5 transition-colors hover:border-brand/40 hover:text-brand-soft"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Hero Benefits */}
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-line/70 pt-6">
              <div className="flex items-center gap-2 text-[11px] text-muted">
                <ShieldCheck className="size-4 text-success" />
                Verified technicians
              </div>

              <div className="flex items-center gap-2 text-[11px] text-muted">
                <Wallet className="size-4 text-brand-soft" />
                Transparent pricing
              </div>

              <div className="flex items-center gap-2 text-[11px] text-muted">
                <Clock className="size-4 text-brand-soft" />
                Repair tracking
              </div>
            </div>
          </div>

          {/* Right Repair Dashboard Card */}
          <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-brand/10 blur-3xl"
            />

            <div className="relative overflow-hidden rounded-2xl border border-line bg-[#111a2b] shadow-[0_40px_90px_-35px_rgba(0,0,0,0.95)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_-10%,rgba(99,102,241,0.18),transparent_45%)]"
              />

              <div className="relative flex items-center justify-between gap-4 border-b border-line/80 px-5 py-4">
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
                    YOUR REPAIR ACTIVITY
                  </p>

                  <p className="mt-1 text-[13px] font-medium text-ink">
                    Repair dashboard
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand/10 px-2.5 py-1 text-[10px] font-medium text-brand-soft">
                  <span className="size-1.5 rounded-full bg-brand-soft" />
                  Live updates
                </span>
              </div>

              <div className="relative flex min-h-[390px] flex-col items-center justify-center p-6 text-center">
                <div className="grid size-16 place-items-center rounded-2xl border border-brand/20 bg-brand/10 text-brand-soft">
                  <CalendarCheck className="size-7" />
                </div>

                <h2 className="mt-5 text-lg font-semibold text-ink">
                  No active repair yet
                </h2>

                <p className="mt-2 max-w-[280px] text-[12px] leading-6 text-muted">
                  Your repair requests and booking updates will appear here
                  once you book a technician.
                </p>

                <Button href="/services" size="sm" className="mt-6">
                  Book a repair
                  <ArrowRight className="size-4" />
                </Button>

                <div className="mt-8 w-full border-t border-line/70 pt-5">
                  <div className="flex items-center justify-center gap-2 text-[10px] text-muted">
                    <ShieldCheck className="size-3.5 text-success" />
                    Your booking information will stay private
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-[10px] text-muted">
              Book a service to see your repair progress here.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Band */}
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
                index >= 2
                  ? "max-lg:border-t max-lg:border-line/60 max-lg:pt-6"
                  : ""
              } ${index !== 0 ? "lg:border-l lg:pl-7" : ""}`}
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

      {/* Service Categories */}
      <section id="service" className="relative py-20 md:py-24 lg:py-28">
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

      {/* Popular Services */}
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

            <Button href="/services" variant="outline" size="sm">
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

                    <div className="mb-5 mt-4 flex items-center gap-2.5">
                      <Avatar initials={initials} size="sm" tone="slate" />

                      <div className="min-w-0">
                        <p className="truncate text-[11.5px] font-medium text-ink/90">
                          {technician}
                        </p>

                        <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted">
                          <Star className="size-2.5 text-warning" />

                          <span className="font-medium text-ink/80">
                            {rating}
                          </span>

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

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-y border-line/60 bg-navy-900/80 py-20 md:py-24 lg:py-28"
      >
        <div className="container-page">
          <SectionLabel>How it works</SectionLabel>

          <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
            From broken to booked in four simple steps
          </h2>

          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((step, index) => (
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
                    index === howItWorksSteps.length - 1 ? "hidden" : ""
                  }`}
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Featured Technicians */}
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

      {/* Why FixMate */}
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
              Most repair stress comes from surprises. We removed them: the
              price, the person and the progress are visible from the first tap.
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

      {/* Testimonials */}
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

      {/* Final CTA */}
      <section id="final-cta" className="pb-20 pt-4 md:pb-24 lg:pb-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl border border-brand/20 bg-gradient-to-b from-surface to-navy-900 px-5 py-12 text-center shadow-[0_40px_120px_-50px_rgba(99,102,241,0.5)] sm:px-12 sm:py-14 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-line-grid opacity-30 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[110px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-0 size-56 rounded-full bg-brand-soft/10 blur-[90px]"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-brand-soft">
                <Sparkles className="size-3" />
                Same-day slots open today
              </span>

              <h2 className="mt-6 text-[clamp(1.8rem,4.8vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-ink">
                <span className="block">Something broken?</span>

                <span className="block text-brand-soft">
                  Get it booked tonight.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-[13.5px] leading-7 text-muted">
                Describe the problem and compare verified technicians near
                you. No payment until the repair is done.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  href="/services"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Find a technician
                  <ArrowRight className="size-4" />
                </Button>

                <Button
                  href="/become-a-technician"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Join as a technician
                </Button>
              </div>

              <p className="mt-5 text-[10.5px] text-muted">
                Free cancellation up to 1 hour before your slot.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Backend Connection Test */}
      <div className="p-4 text-center">
        <h2 className="text-xl font-bold">Backend Connection Test</h2>
        <p>{message}</p>
      </div>
    </>
  );
}