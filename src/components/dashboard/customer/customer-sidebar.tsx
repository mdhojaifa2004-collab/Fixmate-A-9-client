
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type CustomerSidebarProps = {
  isOpen?: boolean;
  onClose?: () => void;
  onLogout?: () => void;
};

const menuItems = [
  {
    label: "Overview",
    href: "/dashboard/customer-dashboard",
    icon: "overview",
  },
  {
    label: "My Bookings",
    href: "/dashboard/customer-dashboard/bookings",
    icon: "bookings",
  },
  {
    label: "Payments",
    href: "/dashboard/customer-dashboard/payments",
    icon: "payments",
  },
  {
    label: "Profile",
    href: "/dashboard/customer-dashboard/profile",
    icon: "profile",
  },
];

function MenuIcon({ name }: { name: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "overview":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      );

    case "bookings":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      );

    case "payments":
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <path d="M2.5 10h19M7 15h3" />
        </svg>
      );

    case "profile":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      );

    default:
      return null;
  }
}

export default function CustomerSidebar({
  isOpen = false,
  onClose,
  onLogout,
}: CustomerSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#293449] bg-[#090F1D] transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-[82px] items-center justify-between border-b border-[#293449] px-6">
          <Link
            href="/dashboard/customer-dashboard"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6366F1] text-xl font-bold text-white">
              F
            </div>

            <div>
              <h2 className="text-xl font-bold tracking-wide text-[#F8FAFC]">
                FixMate
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Customer Dashboard
              </p>
            </div>
          </Link>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-[#94A3B8] hover:bg-[#151D2E] hover:text-white lg:hidden"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#64748B]">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const isActive =
                item.href === "/dashboard/customer-dashboard"
                  ? pathname === item.href
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#6366F1] text-white shadow-lg shadow-indigo-500/10"
                      : "text-[#94A3B8] hover:bg-[#151D2E] hover:text-[#F8FAFC]"
                  }`}
                >
                  <span
                    className={
                      isActive
                        ? "text-white"
                        : "text-[#94A3B8] group-hover:text-[#A5B4FC]"
                    }
                  >
                    <MenuIcon name={item.icon} />
                  </span>

                  <span>{item.label}</span>

                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Support Card */}
          <div className="mt-10 rounded-2xl border border-[#293449] bg-[#151D2E] p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#6366F1]/15 text-lg text-[#A5B4FC]">
              ?
            </div>

            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              Need Help?
            </h3>

            <p className="mt-1 text-xs leading-5 text-[#94A3B8]">
              Have questions about your repair? Our support team is here to
              help.
            </p>

            <Link
              href="mailto:support@fixmate.example"
              onClick={onClose}
              className="mt-4 flex w-full items-center justify-center rounded-lg border border-[#6366F1]/40 px-3 py-2 text-xs font-semibold text-[#A5B4FC] transition hover:bg-[#6366F1]/10"
            >
              Contact Support
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#293449] p-4">
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#94A3B8] transition hover:bg-red-500/10 hover:text-[#EF4444]"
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
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="M16 17l5-5-5-5M21 12H9" />
            </svg>

            <span>Logout</span>
          </button>

          <p className="mt-3 text-center text-[11px] text-[#64748B]">
            © 2026 FixMate. All rights reserved.
          </p>
        </div>
      </aside>
    </>
  );
}
