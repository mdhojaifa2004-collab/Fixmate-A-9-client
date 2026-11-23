import type { ReactNode } from "react";

type SectionLabelProps = {
  children: ReactNode;
  className?: string;
};

export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-soft ${className}`}
    >
      <span aria-hidden="true" className="h-px w-5 bg-brand/70" />
      {children}
    </p>
  );
}
