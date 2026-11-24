
"use client";

import { useMemo, useState } from "react";

type Approval = {
  id: number;
  name: string;
  technician: string;
  category: string;
  price: string;
  status: "Pending" | "Approved" | "Rejected";
};

const revenueData = [
  { month: "Jul", value: 145 },
  { month: "Aug", value: 160 },
  { month: "Sep", value: 172 },
  { month: "Oct", value: 195 },
  { month: "Nov", value: 215 },
  { month: "Dec", value: 238 },
];

const bookingData = [
  { name: "Completed", value: 892, color: "#22c55e" },
  { name: "In progress", value: 214, color: "#6366f1" },
  { name: "Pending", value: 126, color: "#f59e0b" },
  { name: "Cancelled", value: 52, color: "#ef4444" },
];

const initialApprovals: Approval[] = [
  {
    id: 1,
    name: "Inverter AC PCB repair",
    technician: "Rahim Uddin",
    category: "AC and cooling",
    price: "৳5,200",
    status: "Pending",
  },
  {
    id: 2,
    name: "Gaming laptop thermal repaste",
    technician: "Nusrat Jahan",
    category: "Laptops",
    price: "৳1,400",
    status: "Pending",
  },
  {
    id: 3,
    name: "Smart TV software reset",
    technician: "Imran Khan",
    category: "TVs",
    price: "৳700",
    status: "Pending",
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

function Icon({
  name,
  size = 17,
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
    bookings: "M4 6h16 M4 12h16 M4 18h16",
    transactions: "M3 5h18v14H3z M3 10h18",
    analytics: "M3 3v18h18 M7 14l4-4 4 4 5-7",
    search:
      "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35",
    bell:
      "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4",
    check: "M20 6L9 17l-5-5",
    close: "M18 6L6 18 M6 6l12 12",
    menu: "M3 6h18 M3 12h18 M3 18h18",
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
    Active: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    Suspended: "border-red-500/30 bg-red-500/10 text-red-400",
    Approved: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    Pending: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    Rejected: "border-red-500/30 bg-red-500/10 text-red-400",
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

/* UNIQUE REVENUE CHART */

function RevenueChart({
  data,
  selected,
  onSelect,
}: {
  data: typeof revenueData;
  selected: number;
  onSelect: (index: number) => void;
}) {
  const maxValue = Math.max(...data.map((item) => item.value));
  const selectedItem = data[selected];
  const highestItem = data.reduce((a, b) =>
    a.value > b.value ? a : b
  );

  return (
    <div className="mt-6 rounded-2xl border border-[#253044] bg-[#090e1a] p-4 sm:p-5">

      {/* Chart Header */}

      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400">
            Monthly performance
          </p>

          <h4 className="mt-1 text-lg font-bold">
            Revenue growth
          </h4>
        </div>

        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-3 py-2">
          <span className="text-xs font-semibold text-indigo-300">
            6 Months
          </span>
        </div>
      </div>

      {/* Chart Bars */}

      <div className="mt-7 flex h-[220px] items-end justify-between gap-2 sm:gap-4">

        {data.map((item, index) => {
          const height = (item.value / maxValue) * 155;
          const isSelected = selected === index;

          return (
            <button
              key={item.month}
              onClick={() => onSelect(index)}
              className="group flex h-full flex-1 flex-col items-center justify-end"
            >

              {/* Value */}

              <div
                className={`mb-2 text-[10px] font-bold transition sm:text-xs ${
                  isSelected
                    ? "text-indigo-300"
                    : "text-slate-500 opacity-0 group-hover:opacity-100"
                }`}
              >
                ৳{item.value}k
              </div>

              {/* Bar */}

              <div
                className="relative flex w-full max-w-[42px] items-end overflow-hidden rounded-t-xl transition-all duration-500"
                style={{ height: `${height}px` }}
              >
                <div
                  className={`h-full w-full rounded-t-xl transition-all duration-500 ${
                    isSelected
                      ? "bg-gradient-to-t from-indigo-600 via-indigo-500 to-violet-400 shadow-[0_0_25px_rgba(99,102,241,0.35)]"
                      : "bg-[#253044] group-hover:bg-indigo-500/40"
                  }`}
                />

                {/* Selected bar highlight */}

                {isSelected && (
                  <div className="absolute left-0 top-0 h-1 w-full rounded-full bg-white/40" />
                )}
              </div>

              {/* Month */}

              <span
                className={`mt-3 text-xs transition ${
                  isSelected
                    ? "font-bold text-white"
                    : "text-slate-500 group-hover:text-slate-300"
                }`}
              >
                {item.month}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Summary */}

      <div className="mt-6 grid grid-cols-2 gap-3">

        <div className="rounded-xl border border-[#253044] bg-[#151e30] p-3">
          <p className="text-[10px] text-slate-400">
            Highest revenue
          </p>

          <p className="mt-2 text-sm font-bold text-emerald-400">
            ৳{highestItem.value}k
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {highestItem.month}
          </p>
        </div>

        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3">
          <p className="text-[10px] text-slate-400">
            Selected revenue
          </p>

          <p className="mt-2 text-sm font-bold text-indigo-300">
            ৳{selectedItem.value}k
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {selectedItem.month}
          </p>
        </div>

      </div>

    </div>
  );
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [approvals, setApprovals] = useState(initialApprovals);
  const [users, setUsers] = useState(initialUsers);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(5);
  const [bookingFilter, setBookingFilter] = useState("All");
  const [message, setMessage] = useState("");

  const navItems = [
    { name: "Overview", icon: "overview" },
    { name: "Users", icon: "users" },
    { name: "Approvals", icon: "approvals" },
    { name: "All bookings", icon: "bookings" },
    { name: "Transactions", icon: "transactions" },
    { name: "Analytics", icon: "analytics" },
  ];

  function updateApproval(
    id: number,
    status: "Approved" | "Rejected"
  ) {
    setApprovals((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );

    setMessage(`Service ${status.toLowerCase()} successfully.`);
  }

  function toggleUser(id: number) {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active"
                  ? "Suspended"
                  : "Active",
            }
          : user
      )
    );
  }

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const roleMatches =
        filter === "All" || user.role === filter;

      const searchMatches = `${user.name} ${user.email} ${user.role}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return roleMatches && searchMatches;
    });
  }, [users, filter, search]);

  const pendingApprovals = approvals.filter(
    (item) => item.status === "Pending"
  );

  const bookingTotal = bookingData.reduce(
    (total, item) => total + item.value,
    0
  );

  const selectedRevenue = revenueData[selectedMonth];

  const filteredBookings =
    bookingFilter === "All"
      ? bookingData
      : bookingData.filter(
          (item) => item.name === bookingFilter
        );

  return (
    <div className="min-h-screen bg-[#090e1a] text-white">
      <div className="flex min-h-screen">

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col border-r border-[#253044] bg-[#090e1a] transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
        >
          <div className="flex h-[72px] items-center gap-3 px-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500">
              <Icon name="overview" size={18} />
            </div>

            <h1 className="text-lg font-bold">FixMate</h1>
          </div>

          <div className="px-4 pt-5">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
              Administration
            </p>

            <nav className="space-y-1">
              {navItems.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setSidebarOpen(false);

                    const section = document.getElementById(
                      item.name === "Overview"
                        ? "overview"
                        : item.name === "Approvals"
                        ? "approvals"
                        : item.name === "Users"
                        ? "users"
                        : item.name === "Analytics"
                        ? "analytics"
                        : "overview"
                    );

                    section?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                    index === 0
                      ? "bg-indigo-500/15 text-white"
                      : "text-slate-300 hover:bg-[#151e30]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon name={item.icon} />
                    {item.name}
                  </span>

                  {item.name === "Approvals" &&
                    pendingApprovals.length > 0 && (
                      <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-400">
                        {pendingApprovals.length}
                      </span>
                    )}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto border-t border-[#253044] p-4">
            <div className="flex items-center gap-3 rounded-xl bg-[#151e30] p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300">
                AD
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Administrator
                </p>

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
                <Icon name="menu" />
              </button>

              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Icon name="search" />
                </div>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search users..."
                  className="w-[180px] rounded-xl border border-[#253044] bg-[#151e30] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 sm:w-[280px]"
                />
              </div>
            </div>

            <button
              className="relative rounded-xl border border-[#253044] p-2.5 text-slate-300"
              aria-label="Notifications"
            >
              <Icon name="bell" size={18} />

              {pendingApprovals.length > 0 && (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-indigo-500" />
              )}
            </button>
          </header>

          <div
            id="overview"
            className="mx-auto max-w-[1600px] space-y-5 p-4 sm:p-6 lg:p-7"
          >

            {/* Heading */}

            <section>
              <h2 className="text-2xl font-bold tracking-tight">
                Platform overview
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                {pendingApprovals.length} services waiting for approval.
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
                  note: `${pendingApprovals.length} pending approval`,
                  color: "text-amber-400",
                },
                {
                  title: "Bookings",
                  value: bookingTotal.toLocaleString(),
                  note: "+9% vs October",
                  color: "text-emerald-400",
                },
                {
                  title: "Revenue",
                  value: `৳${selectedRevenue.value}k`,
                  note: `${selectedRevenue.month} platform fees`,
                  color: "text-indigo-400",
                },
              ].map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 transition hover:border-indigo-500/30"
                >
                  <p className="text-xs font-medium text-slate-400">
                    {stat.title}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    {stat.value}
                  </h3>

                  <p className={`mt-2 text-[10px] ${stat.color}`}>
                    {stat.note}
                  </p>
                </div>
              ))}
            </section>

            {/* Analytics */}

            <section
              id="analytics"
              className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]"
            >

              {/* Revenue */}

              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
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

                <div className="mt-5">
                  <p className="text-3xl font-bold">
                    ৳{selectedRevenue.value},000
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Selected month: {selectedRevenue.month}
                  </p>
                </div>

                <RevenueChart
                  data={revenueData}
                  selected={selectedMonth}
                  onSelect={setSelectedMonth}
                />
              </div>

              {/* Booking overview */}

              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
                <h3 className="text-base font-bold">
                  Booking overview
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  {bookingTotal.toLocaleString()} bookings in November
                </p>

                <div className="mt-5 flex h-3 overflow-hidden rounded-full">
                  {bookingData.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        width: `${(item.value / bookingTotal) * 100}%`,
                        backgroundColor: item.color,
                      }}
                      title={`${item.name}: ${item.value}`}
                    />
                  ))}
                </div>

                <div className="mt-5 space-y-3">
                  {bookingData.map((item) => (
                    <button
                      key={item.name}
                      onClick={() =>
                        setBookingFilter((prev) =>
                          prev === item.name ? "All" : item.name
                        )
                      }
                      className={`flex w-full items-center justify-between rounded-xl p-3 text-xs transition ${
                        bookingFilter === item.name
                          ? "bg-[#090e1a]"
                          : "hover:bg-[#090e1a]/60"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />

                        {item.name}
                      </span>

                      <span className="flex items-center gap-3 text-slate-400">
                        <span>
                          {(
                            (item.value / bookingTotal) *
                            100
                          ).toFixed(1)}%
                        </span>

                        <span className="font-semibold text-white">
                          {item.value}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>

                {bookingFilter !== "All" && (
                  <div className="mt-4 rounded-xl border border-[#253044] bg-[#090e1a] p-3">
                    <p className="text-xs text-slate-400">
                      Selected category
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {bookingFilter}
                    </p>

                    <p className="mt-1 text-xs text-indigo-300">
                      {
                        bookingData.find(
                          (item) => item.name === bookingFilter
                        )?.value
                      }{" "}
                      bookings
                    </p>

                    <button
                      onClick={() => setBookingFilter("All")}
                      className="mt-3 text-xs text-indigo-400 hover:text-indigo-300"
                    >
                      Clear selection
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Service approvals */}

            <section
              id="approvals"
              className="rounded-2xl border border-[#253044] bg-[#151e30] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold">
                  Service approvals
                </h3>

                <p className="text-xs text-slate-400">
                  Customers only see services after approval
                </p>
              </div>

              {message && (
                <div className="mt-4 flex items-center justify-between rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-4 py-3 text-xs text-indigo-300">
                  <span>{message}</span>

                  <button onClick={() => setMessage("")}>
                    <Icon name="close" size={14} />
                  </button>
                </div>
              )}

              <div className="mt-4 space-y-3">
                {approvals.map((service) => (
                  <div
                    key={service.id}
                    className="flex flex-col gap-4 rounded-xl border border-[#253044] p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold">
                        {service.name}
                      </h4>

                      <p className="mt-1 text-xs text-slate-400">
                        {service.technician} · {service.category}
                      </p>

                      <p className="mt-1 text-xs text-slate-300">
                        Starting at {service.price}
                      </p>

                      <div className="mt-2">
                        <StatusBadge status={service.status} />
                      </div>
                    </div>

                    {service.status === "Pending" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            updateApproval(service.id, "Approved")
                          }
                          className="rounded-lg bg-indigo-500 px-4 py-2 text-xs font-semibold transition hover:bg-indigo-600"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateApproval(service.id, "Rejected")
                          }
                          className="rounded-lg border border-[#253044] px-4 py-2 text-xs font-semibold transition hover:bg-[#090e1a]"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          setApprovals((prev) =>
                            prev.map((item) =>
                              item.id === service.id
                                ? {
                                    ...item,
                                    status: "Pending",
                                  }
                                : item
                            )
                          )
                        }
                        className="rounded-lg border border-[#253044] px-3 py-2 text-xs font-semibold hover:bg-[#090e1a]"
                      >
                        Undo
                      </button>
                    )}
                  </div>
                ))}

                {approvals.length === 0 && (
                  <p className="py-6 text-center text-sm text-slate-400">
                    No services available.
                  </p>
                )}
              </div>
            </section>

            {/* User management */}

            <section
              id="users"
              className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]"
            >
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-base font-bold">
                  User management
                </h3>

                <div className="flex flex-wrap gap-2">
                  {["All", "Customer", "Technician"].map(
                    (item) => (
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
                    )
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left">
                  <thead>
                    <tr className="border-b border-[#253044] text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <th className="px-5 py-3">User</th>
                      <th className="px-5 py-3">Role</th>
                      <th className="px-5 py-3">Joined</th>
                      <th className="px-5 py-3">Activity</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">
                        Action
                      </th>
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

                        <td className="px-5 py-4 text-xs">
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

            <footer className="border-t border-[#253044] py-5 text-center text-xs text-slate-500">
              © 2026 FixMate Admin Panel. All rights reserved.
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
