
"use client";

import { useState } from "react";

const bookings = [
  { id: "FX-2841", service: "AC servicing", technician: "Rahim Uddin", date: "Today", status: "On the way", amount: "৳1,200" },
  { id: "FX-2839", service: "Fridge not cooling", technician: "Farhana Akter", date: "Nov 24", status: "Pending", amount: "৳1,500" },
  { id: "FX-2790", service: "Phone screen", technician: "Tanvir Hossain", date: "Nov 12", status: "Completed", amount: "৳3,500" },
  { id: "FX-2744", service: "Laptop diagnostics", technician: "Nusrat Jahan", date: "Oct 29", status: "Completed", amount: "৳600" },
];

const payments = [
  { name: "Phone screen", date: "Nov 12 · Card", amount: "৳3,500" },
  { name: "Laptop diagnostics", date: "Oct 29 · bKash", amount: "৳600" },
  { name: "AC servicing", date: "Sep 30 · Cash", amount: "৳1,200" },
  { name: "TV backlight", date: "Sep 02 · Card", amount: "৳3,000" },
];

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const icons: Record<string, string> = {
    overview: "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35",
    bookings: "M4 6h16 M4 12h16 M4 18h16",
    payments: "M3 5h18v14H3z M3 10h18",
    profile: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4",
    plus: "M12 5v14 M5 12h14",
    arrow: "M5 12h14 M12 5l7 7-7 7",
    clock: "M12 8v4l3 2 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z",
    wrench: "M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18a3 3 0 0 0 4 4l5.3-5.3a5 5 0 0 0 6.4-6.4L16 13l-4-4z",
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={icons[name] || icons.overview} />
    </svg>
  );
}

function Status({ status }: { status: string }) {
  const styles: Record<string, string> = {
    "On the way": "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
    Pending: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    Completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  };

  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${styles[status] || styles.Pending}`}>
      {status}
    </span>
  );
}

export default function CustomerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { label: "Overview", icon: "overview" },
    { label: "Browse services", icon: "search" },
    { label: "My bookings", icon: "bookings" },
    { label: "Payments", icon: "payments" },
    { label: "Profile", icon: "profile" },
  ];

  return (
    <div className="min-h-screen bg-[#090e1a] text-white">
      <div className="flex min-h-screen">

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col border-r border-[#253044] bg-[#090e1a] transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Logo */}
          <div className="flex h-[72px] items-center gap-3 px-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500 text-white">
              <Icon name="wrench" size={19} />
            </div>
            <h1 className="text-lg font-bold tracking-tight">FixMate</h1>
          </div>

          {/* Navigation */}
          <div className="px-4 pt-5">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
              Customer
            </p>

            <nav className="space-y-1">
              {navItems.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    index === 0
                      ? "bg-indigo-500/15 text-white"
                      : "text-slate-300 hover:bg-[#151e30] hover:text-white"
                  }`}
                >
                  <Icon name={item.icon} size={18} />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Sidebar user */}
          <div className="mt-auto border-t border-[#253044] p-4">
            <div className="flex items-center gap-3 rounded-xl bg-[#151e30] p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300">
                SA
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Sadia</p>
                <p className="text-xs text-slate-400">Customer account</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1">

          {/* Topbar */}
          <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#253044] bg-[#090e1a]/95 px-4 backdrop-blur-md sm:px-6 lg:px-7">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg border border-[#253044] p-2 text-slate-300 lg:hidden"
              >
                <Icon name="overview" />
              </button>

              <div className="relative hidden sm:block">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Icon name="search" size={17} />
                </div>
                <input
                  type="text"
                  placeholder="Search bookings and technicians"
                  className="w-[280px] rounded-xl border border-[#253044] bg-[#151e30] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-indigo-500 md:w-[360px]"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="relative rounded-xl border border-[#253044] p-2.5 text-slate-300 transition hover:bg-[#151e30]">
                <Icon name="bell" size={18} />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500" />
              </button>

              <button className="flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold transition hover:bg-indigo-600">
                <Icon name="plus" size={18} />
                <span className="hidden sm:inline">New repair request</span>
                <span className="sm:hidden">New request</span>
              </button>
            </div>
          </header>

          {/* Content */}
          <div className="mx-auto max-w-[1600px] space-y-5 p-4 sm:p-6 lg:p-7">

            {/* Welcome */}
            <section>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Good evening, Sadia
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Your AC repair is on the way. Everything else is up to date.
              </p>
            </section>

            {/* Stats */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "Total bookings", value: "14", subtitle: "Since March 2026" },
                { title: "Pending", value: "2", subtitle: "1 awaiting technician" },
                { title: "Completed", value: "11", subtitle: "100% under warranty" },
                { title: "Total spent", value: "৳18,400", subtitle: "Across 11 repairs" },
              ].map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 transition hover:border-indigo-500/30"
                >
                  <p className="text-xs font-medium text-slate-400">{stat.title}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    {stat.value}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">{stat.subtitle}</p>
                </div>
              ))}
            </section>

            {/* Active booking */}
            <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_240px]">
              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-400">Active booking · FX-2841</p>
                    <h3 className="mt-2 text-lg font-bold">
                      AC servicing and gas refill
                    </h3>
                  </div>
                  <Status status="On the way" />
                </div>

                {/* Technician */}
                <div className="mt-5 flex flex-col gap-4 rounded-xl border border-[#253044] bg-[#090e1a] p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#253044] text-xs font-bold text-indigo-300">
                      RU
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Rahim Uddin</p>
                      <p className="mt-1 text-xs text-slate-400">
                        4.9 rating · Arrives today by 7:30 PM
                      </p>
                    </div>
                  </div>

                  <button className="rounded-xl border border-[#253044] px-4 py-2 text-sm font-semibold transition hover:bg-[#151e30]">
                    View booking
                  </button>
                </div>

                {/* Progress */}
                <div className="mt-5 grid grid-cols-5 gap-2">
                  {["Requested", "Assigned", "On the way", "In repair", "Payment"].map((step, index) => (
                    <div key={step}>
                      <div
                        className={`h-1 rounded-full ${
                          index < 2
                            ? "bg-indigo-500"
                            : index === 2
                            ? "bg-indigo-300"
                            : "bg-[#253044]"
                        }`}
                      />
                      <p
                        className={`mt-2 text-[10px] font-medium sm:text-xs ${
                          index === 2
                            ? "text-indigo-300"
                            : index < 2
                            ? "text-white"
                            : "text-slate-400"
                        }`}
                      >
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 hidden rounded-xl bg-[#090e1a]/50 p-4 sm:block">
                  <p className="text-xs leading-6 text-slate-400">
                    Your technician is on the way. You will receive an update once the repair process starts.
                  </p>
                </div>
              </div>

              {/* Quick actions */}
              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
                <h3 className="mb-4 text-base font-bold">Quick actions</h3>
                <div className="space-y-2">
                  {[
                    { name: "Request a repair", icon: "plus" },
                    { name: "Track my bookings", icon: "clock" },
                    { name: "Download receipts", icon: "payments" },
                    { name: "Update my address", icon: "profile" },
                  ].map((action) => (
                    <button
                      key={action.name}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#253044] px-3 py-3 text-left text-xs font-semibold transition hover:border-indigo-500/40 hover:bg-[#090e1a]"
                    >
                      <span className="flex items-center gap-3">
                        <Icon name={action.icon} size={17} />
                        {action.name}
                      </span>
                      <Icon name="arrow" size={15} />
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Tables */}
            <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_240px]">

              {/* Bookings table */}
              <div className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
                <div className="flex items-center justify-between p-5">
                  <h3 className="text-base font-bold">Recent bookings</h3>
                  <button className="text-xs font-semibold text-indigo-300 transition hover:text-indigo-200">
                    View all
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left">
                    <thead>
                      <tr className="border-b border-[#253044] text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        <th className="px-5 py-3">Booking</th>
                        <th className="px-5 py-3">Service</th>
                        <th className="px-5 py-3">Technician</th>
                        <th className="px-5 py-3">Date</th>
                        <th className="px-5 py-3">Status</th>
                        <th className="px-5 py-3 text-right">Amount</th>
                      </tr>
                    </thead>

                    <tbody>
                      {bookings.map((booking) => (
                        <tr
                          key={booking.id}
                          className="border-b border-[#253044] last:border-0 transition hover:bg-[#090e1a]/40"
                        >
                          <td className="px-5 py-4 text-xs text-slate-400">{booking.id}</td>
                          <td className="px-5 py-4 text-xs font-semibold">{booking.service}</td>
                          <td className="px-5 py-4 text-xs font-medium">{booking.technician}</td>
                          <td className="px-5 py-4 text-xs text-slate-400">{booking.date}</td>
                          <td className="px-5 py-4"><Status status={booking.status} /></td>
                          <td className="px-5 py-4 text-right text-xs font-bold">{booking.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="border-t border-[#253044] px-5 py-3 text-xs text-slate-500 xl:hidden">
                  Scroll horizontally to view all booking details.
                </div>
              </div>

              {/* Payments */}
              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-base font-bold">Recent payments</h3>
                  <button className="text-xs font-semibold text-indigo-300">All</button>
                </div>

                <div className="space-y-0">
                  {payments.map((payment, index) => (
                    <div
                      key={payment.name + payment.date}
                      className={`flex items-center justify-between gap-3 py-3 ${
                        index !== payments.length - 1 ? "border-b border-[#253044]" : ""
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300">
                          <Icon name="payments" size={17} />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold">{payment.name}</p>
                          <p className="mt-1 text-[10px] text-slate-400">{payment.date}</p>
                        </div>
                      </div>
                      <p className="shrink-0 text-xs font-bold">{payment.amount}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-[#253044] py-5 text-center text-xs text-slate-500">
              © 2026 FixMate. All rights reserved.
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}
