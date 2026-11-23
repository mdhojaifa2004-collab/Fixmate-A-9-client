import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-all duration-200 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-ink shadow-[0_10px_30px_-14px_rgba(99,102,241,0.95)] ring-1 ring-white/10 hover:bg-[#5558ea] hover:shadow-[0_14px_36px_-14px_rgba(99,102,241,1)] active:translate-y-px",
  secondary:
    "border border-line bg-white/[0.04] text-ink hover:border-white/20 hover:bg-white/[0.08]",
  outline:
    "border border-line bg-transparent text-ink hover:border-brand/60 hover:bg-brand/[0.07] hover:text-ink",
  ghost: "text-muted hover:bg-white/[0.04] hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
};

type ButtonStyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className = "",
}: ButtonStyleOptions = {}) {
  return [base, variants[variant], sizes[size], className]
    .filter(Boolean)
    .join(" ");
}

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      href={href}
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {children}
    </a>
  );
}
