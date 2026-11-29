import Link from "next/link";
import { Wrench } from "@/components/ui/icons";

type LogoProps = {
  className?: string;
  href?: string;
};

export function Logo({ className = "", href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="FixMate home"
      className={`group inline-flex items-center gap-2.5 rounded-lg ${className}`}
    >
      <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-gradient-to-br from-brand to-[#4f46e5] shadow-[0_8px_24px_-8px_rgba(99,102,241,0.9)] ring-1 ring-white/15">
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(255,255,255,0.35),transparent_60%)]"
        />
        <Wrench className="relative size-[18px] text-ink" strokeWidth={2.25} />
      </span>
      <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
        FixMate
      </span>
    </Link>
  );
}
