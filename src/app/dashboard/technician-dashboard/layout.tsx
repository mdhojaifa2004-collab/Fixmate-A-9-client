
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import {
  Menu,
  X,
  LayoutDashboard,
  ClipboardList,
  BriefcaseBusiness,
  Wrench,
  Wallet,
  UserRound,
  Bell,
  LogOut,
  Settings,
  Headphones,
} from "lucide-react";

const menuItems = [
  {
    label: "Overview",
    href: "/dashboard/technician-dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Requests",
    href: "/dashboard/technician-dashboard/requests",
    icon: ClipboardList,
  },
  {
    label: "Active Jobs",
    href: "/dashboard/technician-dashboard/active-jobs",
    icon: BriefcaseBusiness,
  },
  {
    label: "My Services",
    href: "/dashboard/technician-dashboard/my-services",
    icon: Wrench,
  },
  {
    label: "Earnings",
    href: "/dashboard/technician-dashboard/earnings",
    icon: Wallet,
  },
  {
    label: "Profile",
    href: "/dashboard/technician-dashboard/profile",
    icon: UserRound,
  },
];

const pageTitles: Record<string, string> = {
  "/dashboard/technician-dashboard": "Overview",
  "/dashboard/technician-dashboard/requests": "Incoming Requests",
  "/dashboard/technician-dashboard/active-jobs": "Active Jobs",
  "/dashboard/technician-dashboard/my-services": "My Services",
  "/dashboard/technician-dashboard/earnings": "Earnings Overview",
  "/dashboard/technician-dashboard/profile": "My Profile",
};

export default function TechnicianDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
      {sidebarOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#293449] bg-[#090F1D] transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[#293449] px-6">
          <Link
            href="/dashboard/technician-dashboard"
            className="text-2xl font-bold tracking-tight"
          >
            Fix<span className="text-[#6366F1]">Mate</span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-[#94A3B8] hover:bg-[#151D2E] lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="border-b border-[#293449] px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-[2px] text-[#94A3B8]">
            Technician Panel
          </p>
          <p className="mt-2 text-sm text-[#F8FAFC]">
            Manage your repair business
          </p>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Menu
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard/technician-dashboard" &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/20"
                    : "text-[#94A3B8] hover:bg-[#151D2E] hover:text-white"
                }`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#293449] p-4">
          <div className="mb-4 rounded-xl border border-[#293449] bg-[#151D2E] p-4">
            <div className="mb-2 flex items-center gap-2 text-[#A5B4FC]">
              <Headphones size={18} />
              <span className="text-sm font-semibold">Need Help?</span>
            </div>
            <p className="mb-3 text-xs leading-5 text-[#94A3B8]">
              Contact our support team if you need assistance.
            </p>
            <Link
              href="/contact"
              className="text-xs font-semibold text-[#A5B4FC] hover:text-white"
            >
              Contact Support →
            </Link>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#94A3B8] transition hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen lg:pl-[260px]">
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
                {pageTitles[pathname] || "Technician Dashboard"}
              </h1>
              <p className="hidden text-xs text-[#94A3B8] sm:block">
                Manage your services and repair jobs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              className="relative rounded-full p-2 text-[#94A3B8] hover:bg-[#151D2E] hover:text-white"
              aria-label="Notifications"
            >
              <Bell size={21} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#6366F1]" />
            </button>

            <div className="hidden items-center gap-2 text-[#94A3B8] sm:flex">
              <Settings size={18} />
            </div>

            <div className="flex items-center gap-3 border-l border-[#293449] pl-3 sm:pl-5">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-medium text-white">
                  Technician
                </p>
                <p className="text-xs text-[#94A3B8]">Service Provider</p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6366F1] font-semibold text-white">
                T
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
