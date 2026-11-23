"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Technicians", href: "#technicians" },
  { label: "Why FixMate", href: "#why-fixmate" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-navy-950/85 backdrop-blur-xl">
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <div className="flex items-center gap-10 xl:gap-14">
          <Logo />

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] font-medium text-muted transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="/sign-in"
            className="inline-flex h-9 items-center rounded-lg px-3.5 text-[13px] font-medium text-muted transition-colors hover:bg-white/[0.04] hover:text-ink"
          >
            Sign in
          </a>
          <Button href="#final-cta" size="sm">
            Start free
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="grid size-10 place-items-center rounded-lg border border-line bg-white/[0.03] text-ink transition-colors hover:bg-white/[0.07] lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line/70 bg-navy-950/98 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="container-page py-4">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line/50 py-3.5 text-[15px] font-medium text-ink"
                  >
                    {link.label}
                    <ArrowRight className="size-4 text-muted" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-2.5 pb-2">
              <Button href="#final-cta" onClick={() => setOpen(false)}>
                Book a repair
                <ArrowRight className="size-4" />
              </Button>
              <Button
                href="/sign-in"
                variant="secondary"
                onClick={() => setOpen(false)}
              >
                Sign in
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
