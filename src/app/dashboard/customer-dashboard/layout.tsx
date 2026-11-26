
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import CustomerSidebar from "@/components/dashboard/customer/customer-sidebar";
import { Menu, Bell } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/dashboard/customer-dashboard": "Overview",
  "/dashboard/customer-dashboard/bookings": "My Bookings",
  "/dashboard/customer-dashboard/payments": "Payments",
  "/dashboard/customer-dashboard/profile": "My Profile",
};

export default function CustomerDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      // better-auth session clear করে
      await signOut();
    } catch {
      // সার্ভারে পৌঁছাতে না পারলেও navigation হবে
    }

    router.push("/sign-in");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#090F1D] text-[#F8FAFC]">
      <CustomerSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="min-h-screen lg:pl-[260px]">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#293449] bg-[#090F1D]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-[#293449] p-2 text-[#F8FAFC] hover:bg-[#151D2E] lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div>
              <h1 className="text-lg font-semibold sm:text-xl">
                {pageTitles[pathname] || "Customer Dashboard"}
              </h1>
              <p className="hidden text-xs text-[#94A3B8] sm:block">
                Welcome back to FixMate
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              className="relative rounded-full p-2 text-[#94A3B8] transition hover:bg-[#151D2E] hover:text-white"
              aria-label="Notifications"
            >
              <Bell size={21} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#6366F1]" />
            </button>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-medium">Sami Hasan</p>
                <p className="text-xs text-[#94A3B8]">Customer</p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6366F1] font-semibold text-white">
                SH
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
