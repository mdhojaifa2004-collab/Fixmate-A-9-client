import type { ReactNode } from "react";
import { ProfilePhotoProvider } from "@/components/dashboard/shared/profile-photo-context";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ProfilePhotoProvider>
      <div className="min-h-screen bg-[#090F1D] text-[#F8FAFC]">
        {children}
      </div>
    </ProfilePhotoProvider>
  );
}
