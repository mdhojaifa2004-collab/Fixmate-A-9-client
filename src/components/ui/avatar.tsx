type AvatarTone = "indigo" | "lavender" | "slate";
type AvatarSize = "sm" | "md" | "lg";

const tones: Record<AvatarTone, string> = {
  indigo:
    "bg-gradient-to-br from-brand/35 to-brand/10 text-brand-soft ring-brand/30",
  lavender:
    "bg-gradient-to-br from-brand-soft/25 to-brand/10 text-brand-soft ring-brand-soft/25",
  slate: "bg-gradient-to-br from-white/12 to-white/[0.03] text-ink ring-white/10",
};

const sizes: Record<AvatarSize, string> = {
  sm: "size-9 text-[10px]",
  md: "size-11 text-xs",
  lg: "size-12 text-[13px]",
};

type AvatarProps = {
  initials: string;
  tone?: AvatarTone;
  size?: AvatarSize;
  className?: string;
};

export function Avatar({
  initials,
  tone = "indigo",
  size = "md",
  className = "",
}: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-full font-semibold tracking-wide ring-1 ring-inset ${tones[tone]} ${sizes[size]} ${className}`}
    >
      {initials}
    </span>
  );
}
