"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { authClient, signOut } from "@/lib/auth-client";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Technicians", href: "#technicians" },
  { label: "Why FixMate", href: "#why-fixmate" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const dashboardHref =
    user?.role === "technician"
      ? "/dashboard/technician-dashboard"
      : user?.role === "admin"
        ? "/dashboard/admin-dashboard"
        : "/dashboard/customer-dashboard";

  async function handleLogout() {
    try {
      await signOut();
    } finally {
      router.refresh();
    }
  }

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
          {isPending ? (
            <span
              aria-hidden="true"
              className="h-9 w-[156px] rounded-lg bg-white/[0.04]"
            />
          ) : user ? (
            <>
              <Link
                href={dashboardHref}
                className="inline-flex h-9 items-center rounded-lg px-3.5 text-[13px] font-medium text-muted transition-colors hover:bg-white/[0.04] hover:text-ink"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-9 items-center rounded-lg bg-brand px-3.5 text-[13px] font-semibold text-ink transition hover:brightness-110"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/sign-in"
              className="inline-flex h-9 items-center rounded-lg px-3.5 text-[13px] font-medium text-muted transition-colors hover:bg-white/[0.04] hover:text-ink"
            >
              Sign in
            </Link>
          )}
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
              {isPending ? (
                <span
                  aria-hidden="true"
                  className="h-11 rounded-[10px] bg-white/[0.04]"
                />
              ) : user ? (
                <>
                  <Button
                    href={dashboardHref}
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    Dashboard
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      void handleLogout();
                    }}
                    className="inline-flex h-11 items-center justify-center rounded-[10px] bg-brand px-4 text-sm font-semibold text-ink transition hover:brightness-110"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Button
                  href="/sign-in"
                  variant="secondary"
                  onClick={() => setOpen(false)}
                >
                  Sign in
                </Button>
              )}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
