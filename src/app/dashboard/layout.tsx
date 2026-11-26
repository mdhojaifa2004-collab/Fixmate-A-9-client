import type { ReactNode } from "react";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#090F1D] text-[#F8FAFC]">
      {children}
    </div>
  );
}