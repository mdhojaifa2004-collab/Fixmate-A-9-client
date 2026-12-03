import type { ReactNode } from "react";

type ErrorScreenProps = {
  code: string;
  title: string;
  message: string;
  footnote?: string;
  children?: ReactNode;
};

/**
 * Shared FixMate error layout used by the App Router error boundary.
 * Keeps the dark navy / indigo branding used across the site.
 */
export function ErrorScreen({
  code,
  title,
  message,
  footnote,
  children,
}: ErrorScreenProps) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden bg-[#090F1D] px-6 py-12 text-center text-[#F8FAFC]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6366F1]/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative z-10 flex max-w-lg flex-col items-center gap-5">
        <span className="text-[88px] font-black leading-none tracking-tight text-[#6366F1]/20 sm:text-[128px]">
          {code}
        </span>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>

        <p className="max-w-md text-[15px] leading-7 text-[#94A3B8]">
          {message}
        </p>

        <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
          {children}
        </div>

        {footnote ? (
          <p className="text-xs text-[#64748B]">{footnote}</p>
        ) : null}
      </div>
    </main>
  );
}
