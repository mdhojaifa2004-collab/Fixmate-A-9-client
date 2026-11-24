
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import CustomerSidebar from "@/components/dashboard/customer/customer-sidebar";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const pageTitles: Record<string, string> = {
    "/dashboard/customer-dashboard": "Overview",
    "/dashboard/customer-dashboard/bookings": "My Bookings",
    "/dashboard/customer-dashboard/payments": "Payments",
    "/dashboard/profile": "My Profile",
  };

  const pageTitle = pageTitles[pathname] || "Dashboard";

  const handleLogout = () => {
    alert("Logout authentication will be connected in the next step.");
  };

  return (
    <div className="min-h-screen bg-[#090F1D] text-[#F8FAFC]">
      {/* Sidebar */}
      <CustomerSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      {/* Main Area */}
      <div className="min-h-screen lg:pl-[260px]">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#293449] bg-[#090F1D]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#293449] text-[#F8FAFC] transition hover:bg-[#151D2E] lg:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div>
              <h1 className="text-lg font-bold text-[#F8FAFC] sm:text-xl">
                {pageTitle}
              </h1>
              <p className="hidden text-xs text-[#94A3B8] sm:block">
                Welcome to your FixMate dashboard
              </p>
            </div>
          </div>

          {/* Topbar Right */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Notification */}
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => alert("Notifications will be connected later.")}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#293449] text-[#94A3B8] transition hover:bg-[#151D2E] hover:text-white"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
              </svg>
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#EF4444]" />
            </button>

            {/* User Info */}
            <div className="flex items-center gap-3 border-l border-[#293449] pl-3 sm:pl-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6366F1] text-sm font-bold text-white">
                S
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  Sami Hasan
                </p>
                <p className="text-xs text-[#94A3B8]">Customer</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-82px)] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
