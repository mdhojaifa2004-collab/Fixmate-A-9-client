import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicesHeader } from "@/components/layout/services-header";
import { ServiceDetails } from "@/components/services/service-details";
import { apiGet } from "@/lib/api";
import type { PublicService, PublicServiceResponse } from "@/types/service";

type ServicePageProps = PageProps<"/services/[id]">;

function isNotFoundError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    (error.status === 404 || error.status === 400)
  );
}

async function getPublicService(id: string): Promise<PublicService | null> {
  try {
    const response = await apiGet<PublicServiceResponse>(
      `/api/services/${encodeURIComponent(id)}`
    );

    if (!response.success || typeof response.service?._id !== "string") {
      throw new Error("The service API returned an invalid response.");
    }

    return response.service;
  } catch (error) {
    if (isNotFoundError(error)) return null;
    throw error;
  }
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { id } = await params;
  const service = await getPublicService(id);

  return {
    title: service ? `${service.title} — FixMate` : "Service not found — FixMate",
  };
}

export default async function ServicesIdPage({ params }: ServicePageProps) {
  const { id } = await params;
  const service = await getPublicService(id);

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
