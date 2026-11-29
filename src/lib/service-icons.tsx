import {
  AirVent,
  Laptop,
  Refrigerator,
  Smartphone,
  Tv,
  WashingMachine,
  Wrench,
} from "@/components/ui/icons";

type ServiceIconProps = {
  category: string;
  className?: string;
  strokeWidth?: number;
};

export function ServiceIcon({
  category,
  className,
  strokeWidth,
}: ServiceIconProps) {
  const normalizedCategory = category.toLowerCase();

  if (["phone", "mobile", "tablet"].some((word) => normalizedCategory.includes(word))) {
    return <Smartphone className={className} strokeWidth={strokeWidth} />;
  }

  if (["laptop", "computer", "pc"].some((word) => normalizedCategory.includes(word))) {
    return <Laptop className={className} strokeWidth={strokeWidth} />;
  }

  if (["air", "ac", "cool"].some((word) => normalizedCategory.includes(word))) {
    return <AirVent className={className} strokeWidth={strokeWidth} />;
  }

  if (["tv", "television"].some((word) => normalizedCategory.includes(word))) {
    return <Tv className={className} strokeWidth={strokeWidth} />;
  }

  if (["refrigerator", "fridge"].some((word) => normalizedCategory.includes(word))) {
    return <Refrigerator className={className} strokeWidth={strokeWidth} />;
  }

  if (["appliance", "washing", "washer"].some((word) => normalizedCategory.includes(word))) {
    return <WashingMachine className={className} strokeWidth={strokeWidth} />;
  }

  return <Wrench className={className} strokeWidth={strokeWidth} />;
}
