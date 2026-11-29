import type { ComponentType } from "react";
import type { IconProps } from "@/components/ui/icons";

export type ServiceCategory =
  | "Phones"
  | "Laptops"
  | "AC and cooling"
  | "Appliances"
  | "TVs";

export type ServiceArea = "Dhanmondi" | "Gulshan" | "Mirpur" | "Uttara";

export type ServiceReview = {
  name: string;
  initials: string;
  date: string;
  text: string;
};

export type ServiceInfoRow = {
  label: string;
  value: string;
};

export type Service = {
  id: number;
  cat: ServiceCategory;
  icon: ComponentType<IconProps>;
  title: string;
  tech: string;
  rate: number;
  area: ServiceArea;
  coverage: string[];
  serviceArea: string;
  time: string;
  price: number;
  pop: number;
  reviewCount: number;
  description: string;
  included: string[];
  info: ServiceInfoRow[];
  reviews: ServiceReview[];
  techRole: string;
  techExperience: string;
  techReply: string;
  relatedIds: number[];
};

export type PublicService = {
  _id: string;
  title: string;
  price: number;
  cat: string;
  description?: string;
  area?: string;
  serviceArea?: string;
  time?: string;
  estimatedDuration?: string;
  tech?: string;
  image?: string;
  rate?: number;
  reviewCount?: number;
  pop?: number;
  included?: string[];
  info?: ServiceInfoRow[];
  techRole?: string;
  techExperience?: string;
  techReply?: string;
  reviews?: ServiceReview[];
};

export type PublicServicesResponse = {
  success: boolean;
  count: number;
  items: PublicService[];
};

export type PublicServiceResponse = {
  success: boolean;
  service: PublicService;
};
