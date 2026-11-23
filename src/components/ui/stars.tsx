import { Star } from "@/components/ui/icons";

type StarsProps = {
  rating: number;
  count?: number;
  className?: string;
  size?: "sm" | "md";
};

export function Stars({
  rating,
  count = 5,
  className = "",
  size = "sm",
}: StarsProps) {
  const iconSize = size === "md" ? "size-4" : "size-3";

  return (
    <span
      className={`inline-flex items-center gap-0.5 text-warning ${className}`}
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <Star
          key={index}
          className={`${iconSize} ${index < Math.round(rating) ? "opacity-100" : "opacity-25"}`}
        />
      ))}
    </span>
  );
}
