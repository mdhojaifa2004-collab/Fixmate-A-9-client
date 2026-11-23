import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicesHeader } from "@/components/layout/services-header";
import { ServiceDetails } from "@/components/services/service-details";
import { getServiceById } from "@/data/services";

type ServicePageProps = PageProps<"/services/[id]">;

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { id } = await params;
  const service = getServiceById(id);

  return {
    title: service ? `${service.title} — FixMate` : "Service not found — FixMate",
  };
}

export default async function ServicesIdPage({ params }: ServicePageProps) {
  const { id } = await params;
  const service = getServiceById(id);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#090F1D] text-[#F8FAFC]">
      <ServicesHeader />
      <ServiceDetails service={service} />
    </div>
  );
}
