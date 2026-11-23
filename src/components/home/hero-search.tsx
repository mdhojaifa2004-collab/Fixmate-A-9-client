"use client";

import { useState } from "react";
import { buttonStyles } from "@/components/ui/button";
import { ArrowRight, Search } from "@/components/ui/icons";

const popularSearches = [
  "Cracked screen",
  "AC not cooling",
  "Laptop won't boot",
];

export function HeroSearch() {
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    document
      .getElementById("popular-services")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="mt-8">
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex flex-col gap-2 rounded-2xl border border-line bg-surface/75 p-2 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur sm:flex-row sm:items-center"
      >
        <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
          <Search className="size-[18px] shrink-0 text-muted" />
          <label htmlFor="hero-search" className="sr-only">
            What needs fixing?
          </label>
          <input
            id="hero-search"
            name="query"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="What needs fixing? e.g. AC not cooling"
            autoComplete="off"
            className="h-11 w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
          />
        </div>
        <button
          type="submit"
          className={buttonStyles({
            className: "h-11 w-full shrink-0 sm:w-auto",
          })}
        >
          Find a technician
          <ArrowRight className="size-4" />
        </button>
      </form>

      <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-2 px-1 text-[11px]">
        <span className="text-muted">Popular:</span>
        {popularSearches.map((search) => (
          <button
            key={search}
            type="button"
            onClick={() => setQuery(search)}
            className="rounded-full border border-line/80 bg-white/[0.02] px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-brand/40 hover:text-brand-soft"
          >
            {search}
          </button>
        ))}
      </div>
    </div>
  );
}
