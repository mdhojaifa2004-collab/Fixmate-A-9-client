
"use client";

import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  CalendarDays,
  CreditCard,
  ChartNoAxesCombined,
  UserRound,
  Menu,
  X,
  Bell,
  LogOut,
  Wrench,
  Headset,
} from "lucide-react";

const navigation = [
  {
    name: "Overview",
    href: "/dashboard/admin-dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Users",
    href: "/dashboard/admin-dashboard/users",
    icon: Users,
  },
  {
    name: "Approvals",
    href: "/dashboard/admin-dashboard/approvals",
    icon: ClipboardCheck,
  },
  {
    name: "All Bookings",
    href: "/dashboard/admin-dashboard/bookings",
    icon: CalendarDays,
  },
  {
    name: "Transactions",
    href: "/dashboard/admin-dashboard/transactions",
    icon: CreditCard,
  },
  {
    name: "Analytics",
    href: "/dashboard/admin-dashboard/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Profile",
    href: "/dashboard/admin-dashboard/profile",
    icon: UserRound,
  },
];

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentPage =
    navigation.find((item) => item.href === pathname)?.name || "Admin Dashboard";

const handleLogout = async () => {
  try {
    await authClient.signOut();
    window.location.href = "/sign-in";
  } catch (error) {
    console.error("Logout failed:", error);
  }
};

  return (
    <div className="min-h-screen bg-[#090e1a] text-[#F8FAFC]">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#253044] bg-[#101827] transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-[76px] items-center justify-between border-b border-[#253044] px-6">
          <Link
            href="/dashboard/admin-dashboard"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
              <Wrench size={22} className="text-white" />
            </div>

            <div>
              <h2 className="text-xl font-bold tracking-wide">FixMate</h2>
              <p className="text-xs text-slate-400">Admin Panel</p>
            </div>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/dashboard/admin-dashboard"
                  ? pathname === item.href
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                      : "text-slate-400 hover:bg-[#1c2940] hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Support */}
        <div className="border-t border-[#253044] p-4">
          <div className="rounded-xl border border-[#293449] bg-[#151e30] p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400">
              <Headset size={19} />
            </div>

            <h3 className="text-sm font-semibold">Need Help?</h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Contact our support team if you need assistance.
            </p>

            <Link
              href="/contact"
              className="mt-3 block text-sm font-semibold text-indigo-400 hover:text-indigo-300"
            >
              Contact Support →
            </Link>
          </div>

          <button
  onClick={handleLogout}
  className="mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
>
  <LogOut size={19} />
  Logout
</button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen lg:pl-[260px]">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#253044] bg-[#090e1a]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-[#293449] p-2 text-slate-300 hover:bg-[#151e30] lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div>
              <h1 className="text-lg font-bold sm:text-xl">
                {currentPage}
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                Manage your FixMate platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative rounded-xl border border-[#293449] p-2.5 text-slate-400 transition hover:bg-[#151e30] hover:text-white">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-3 border-l border-[#293449] pl-4">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold">Admin</p>
                <p className="text-xs text-slate-500">Administrator</p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-bold text-white">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
