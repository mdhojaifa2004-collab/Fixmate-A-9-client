
"use client";

import { useState } from "react";

const initialApprovals = [
  {
    id: 1,
    name: "Inverter AC PCB repair",
    technician: "Rahim Uddin",
    category: "AC and cooling",
    price: "৳5,200",
  },
  {
    id: 2,
    name: "Gaming laptop thermal repaste",
    technician: "Nusrat Jahan",
    category: "Laptops",
    price: "৳1,400",
  },
  {
    id: 3,
    name: "Smart TV software reset",
    technician: "Imran Khan",
    category: "TVs",
    price: "৳700",
  },
];

const initialUsers = [
  {
    id: 1,
    initials: "SA",
    name: "Sadia Akter",
    email: "sadia@example.com",
    role: "Customer",
    joined: "Mar 2026",
    activity: "14 bookings",
    status: "Active",
  },
  {
    id: 2,
    initials: "RU",
    name: "Rahim Uddin",
    email: "rahim@example.com",
    role: "Technician",
    joined: "Jan 2026",
    activity: "312 repairs",
    status: "Active",
  },
  {
    id: 3,
    initials: "MK",
    name: "Mahmud Karim",
    email: "mahmud@example.com",
    role: "Customer",
    joined: "Apr 2026",
    activity: "6 bookings",
    status: "Active",
  },
  {
    id: 4,
    initials: "NJ",
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Technician",
    joined: "Feb 2026",
    activity: "84 repairs",
    status: "Active",
  },
  {
    id: 5,
    initials: "IK",
    name: "Imran Khan",
    email: "imran@example.com",
    role: "Technician",
    joined: "May 2026",
    activity: "46 repairs",
    status: "Active",
  },
];

const bookingData = [
  { name: "Completed", value: 892, color: "#22c55e" },
  { name: "In progress", value: 214, color: "#6366f1" },
  { name: "Pending", value: 126, color: "#f59e0b" },
  { name: "Cancelled", value: 52, color: "#ef4444" },
];

const revenueData = [
  { month: "Jul", value: 145 },
  { month: "Aug", value: 160 },
  { month: "Sep", value: 172 },
  { month: "Oct", value: 195 },
  { month: "Nov", value: 215 },
  { month: "Dec", value: 238 },
];

function Icon({
  name,
  size = 16,
}: {
  name: string;
  size?: number;
}) {
  const icons: Record<string, string> = {
    overview:
      "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
    users:
      "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M20 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
    approvals:
      "M12 3l9 5-9 5-9-5 9-5z M3 8v8l9 5 9-5V8 M12 13v8",
    bookings:
      "M4 6h16 M4 12h16 M4 18h16",
    transactions:
      "M3 5h18v14H3z M3 10h18",
    analytics:
      "M3 3v18h18 M7 14l4-4 4 4 5-7",
    search:
      "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35",
    bell:
      "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4",
    arrow:
      "M5 12h14 M12 5l7 7-7 7",
    check:
      "M20 6L9 17l-5-5",
    close:
      "M18 6L6 18 M6 6l12 12",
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

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    Suspended:
      "border-red-500/30 bg-red-500/10 text-red-400",
    Approved:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    Pending:
      "border-amber-500/30 bg-amber-500/10 text-amber-400",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2 py-1 text-[10px] font-medium ${
        styles[status] || styles.Pending
      }`}
    >
      {status}
    </span>
  );
}

function RevenueChart() {
  const points = [
    { x: 38, y: 110 },
    { x: 108, y: 100 },
    { x: 178, y: 94 },
    { x: 248, y: 78 },
    { x: 318, y: 68 },
    { x: 388, y: 55 },
  ];

  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = `${path} L 388 170 L 38 170 Z`;

  return (
    <div className="mt-4">
      <svg
        viewBox="0 0 420 200"
        className="w-full"
        preserveAspectRatio="none"
      >
        {/* Grid */}
        {[40, 80, 120, 160].map((y) => (
          <line
            key={y}
            x1="30"
            x2="405"
            y1={y}
            y2={y}
            stroke="#253044"
            strokeWidth="1"
          />
        ))}

        {/* Y axis labels */}
        {[240, 160, 80, 0].map((label, i) => (
          <text
            key={label}
            x="8"
            y={42 + i * 40}
            fill="#94a3b8"
            fontSize="9"
          >
            {label}
          </text>
        ))}

        {/* Area */}
        <path d={areaPath} fill="#6366f1" opacity="0.15" />

        {/* Line */}
        <path
          d={path}
          fill="none"
          stroke="#6366f1"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Points */}
        {points.map((point, i) => (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r="2.5"
            fill="#6366f1"
            stroke="#151e30"
            strokeWidth="1"
          />
        ))}

        {/* Latest value */}
        <text
          x="388"
          y="44"
          fill="white"
          fontSize="10"
          fontWeight="bold"
          textAnchor="middle"
        >
          238
        </text>
      </svg>
    </div>
  );
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [approvals, setApprovals] = useState(initialApprovals);
  const [users, setUsers] = useState(initialUsers);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const navItems = [
    { name: "Overview", icon: "overview" },
    { name: "Users", icon: "users" },
    { name: "Approvals", icon: "approvals", count: "3" },
    { name: "All bookings", icon: "bookings" },
    { name: "Transactions", icon: "transactions" },
    { name: "Analytics", icon: "analytics" },
  ];

  function approveService(id: number) {
    setApprovals((prev) => prev.filter((item) => item.id !== id));
  }

  function rejectService(id: number) {
    setApprovals((prev) => prev.filter((item) => item.id !== id));
  }

  function toggleUser(id: number) {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active" ? "Suspended" : "Active",
            }
          : user
      )
    );
  }

  const filteredUsers = users.filter((user) => {
    const roleMatches =
      filter === "All" || user.role === filter;

    const searchMatches = `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(search.toLowerCase());

    return roleMatches && searchMatches;
  });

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
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500">
              <span className="text-white">
                <Icon name="overview" size={18} />
              </span>
            </div>

            <h1 className="text-lg font-bold tracking-tight">
              FixMate
            </h1>
          </div>

          {/* Navigation */}
          <div className="px-4 pt-5">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
              Administration
            </p>

            <nav className="space-y-1">
              {navItems.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                    index === 0
                      ? "bg-indigo-500/15 text-white"
                      : "text-slate-300 hover:bg-[#151e30] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon name={item.icon} size={17} />
                    {item.name}
                  </span>

                  {item.count && (
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-400">
                      {item.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Sidebar bottom */}
          <div className="mt-auto border-t border-[#253044] p-4">
            <div className="flex items-center gap-3 rounded-xl bg-[#151e30] p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300">
                AD
              </div>
              <div>
                <p className="text-sm font-semibold">Administrator</p>
                <p className="text-xs text-slate-400">
                  Admin account
                </p>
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
                  <Icon name="search" size={16} />
                </div>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search users, services and bookings"
                  className="w-[280px] rounded-xl border border-[#253044] bg-[#151e30] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-indigo-500 md:w-[360px]"
                />
              </div>
            </div>

            <button className="relative rounded-xl border border-[#253044] p-2.5 text-slate-300 transition hover:bg-[#151e30]">
              <Icon name="bell" size={18} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500" />
            </button>
          </header>

          {/* Dashboard content */}
          <div className="mx-auto max-w-[1600px] space-y-5 p-4 sm:p-6 lg:p-7">

            {/* Heading */}
            <section>
              <h2 className="text-2xl font-bold tracking-tight">
                Platform overview
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                {approvals.length} services are waiting for approval. Last updated today, 10:40 AM.
              </p>
            </section>

            {/* Stats */}
            <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
              {[
                {
                  title: "Total users",
                  value: "8,420",
                  note: "+312 this month",
                  color: "text-emerald-400",
                },
                {
                  title: "Technicians",
                  value: "480",
                  note: "12 awaiting review",
                  color: "text-amber-400",
                },
                {
                  title: "Services",
                  value: "1,906",
                  note: "3 pending approval",
                  color: "text-amber-400",
                },
                {
                  title: "Bookings",
                  value: "1,284",
                  note: "+9% vs October",
                  color: "text-emerald-400",
                },
                {
                  title: "Revenue",
                  value: "৳238k",
                  note: "Platform fees, Nov",
                  color: "text-slate-400",
                },
              ].map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 transition hover:border-indigo-500/30"
                >
                  <p className="text-xs font-medium text-slate-400">
                    {stat.title}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold tracking-tight">
                    {stat.value}
                  </h3>

                  <p className={`mt-2 text-[10px] ${stat.color}`}>
                    {stat.note}
                  </p>
                </div>
              ))}
            </section>

            {/* Analytics */}
            <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">

              {/* Revenue */}
              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold">
                      Revenue
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Platform fees collected, thousands ৳
                    </p>
                  </div>

                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-400">
                    +14% vs last quarter
                  </span>
                </div>

                <RevenueChart />

                <div className="mt-2 grid grid-cols-6 text-center text-[10px] text-slate-400">
                  {revenueData.map((item) => (
                    <span key={item.month}>{item.month}</span>
                  ))}
                </div>
              </div>

              {/* Booking overview */}
              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
                <h3 className="text-base font-bold">
                  Booking overview
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  1,284 bookings in November
                </p>

                {/* Progress bar */}
                <div className="mt-5 flex h-2 overflow-hidden rounded-full">
                  {bookingData.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        width: `${(item.value / 1284) * 100}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  ))}
                </div>

                {/* Legend */}
                <div className="mt-5 space-y-3">
                  {bookingData.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-sm"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.name}
                      </span>

                      <span className="text-slate-400">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Service approvals */}
            <section className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold">
                  Service approvals
                </h3>

                <p className="text-xs text-slate-400">
                  Customers only see services after approval
                </p>
              </div>

              <div className="mt-4 divide-y divide-[#253044]">
                {approvals.map((service) => (
                  <div
                    key={service.id}
                    className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h4 className="text-sm font-semibold">
                        {service.name}
                      </h4>

                      <p className="mt-1 text-xs text-slate-400">
                        {service.technician} · {service.category} · Starting at {service.price}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => approveService(service.id)}
                        className="rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold transition hover:bg-indigo-600"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => rejectService(service.id)}
                        className="rounded-lg border border-[#253044] px-3 py-2 text-xs font-semibold transition hover:bg-[#090e1a]"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}

                {approvals.length === 0 && (
                  <p className="py-6 text-center text-sm text-slate-400">
                    No pending service approvals.
                  </p>
                )}
              </div>
            </section>

            {/* User management */}
            <section className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-base font-bold">
                  User management
                </h3>

                {/* Filters */}
                <div className="flex flex-wrap gap-2">
                  {["All", "Customer", "Technician"].map((item) => (
                    <button
                      key={item}
                      onClick={() => setFilter(item)}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                        filter === item
                          ? "border-indigo-500 bg-indigo-500/15 text-indigo-300"
                          : "border-[#253044] text-slate-300 hover:bg-[#090e1a]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* User table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left">
                  <thead>
                    <tr className="border-b border-[#253044] text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <th className="px-5 py-3">User</th>
                      <th className="px-5 py-3">Role</th>
                      <th className="px-5 py-3">Joined</th>
                      <th className="px-5 py-3">Activity</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr
                        key={user.id}
                        className="border-b border-[#253044] last:border-0 transition hover:bg-[#090e1a]/40"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#253044] text-[10px] font-bold text-indigo-300">
                              {user.initials}
                            </div>

                            <div>
                              <p className="text-xs font-semibold">
                                {user.name}
                              </p>

                              <p className="mt-1 text-[10px] text-slate-400">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-xs font-medium">
                          {user.role}
                        </td>

                        <td className="px-5 py-4 text-xs text-slate-400">
                          {user.joined}
                        </td>

                        <td className="px-5 py-4 text-xs text-slate-400">
                          {user.activity}
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge status={user.status} />
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => toggleUser(user.id)}
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                              user.status === "Active"
                                ? "border-[#253044] hover:bg-red-500/10 hover:text-red-400"
                                : "border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
                            }`}
                          >
                            {user.status === "Active"
                              ? "Suspend"
                              : "Activate"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredUsers.length === 0 && (
                  <p className="p-6 text-center text-sm text-slate-400">
                    No users found.
                  </p>
                )}
              </div>

              <div className="border-t border-[#253044] px-5 py-3 text-xs text-slate-500 lg:hidden">
                Scroll horizontally to view all users.
              </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-[#253044] py-5 text-center text-xs text-slate-500">
              © 2026 FixMate Admin Panel. All rights reserved.
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
