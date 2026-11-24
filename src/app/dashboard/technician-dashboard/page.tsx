
"use client";

import { useState, type ReactNode } from "react";
import { AreaChart, ResponsiveContainer } from "recharts";
import {
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
// ========================
// DEMO DATA
// ========================

const spendingData = [
  { month: "Jun", amount: 1200 },
  { month: "Jul", amount: 2400 },
  { month: "Aug", amount: 1800 },
  { month: "Sep", amount: 3200 },
  { month: "Oct", amount: 2600 },
  { month: "Nov", amount: 4100 },
];

const initialRequests = [
  {
    id: "FX-2845",
    service: "AC not cooling, 1.5 ton split",
    location: "Dhanmondi 27",
    time: "Today 7:30 PM",
    amount: "৳1,200",
  },
  {
    id: "FX-2846",
    service: "Window AC compressor noise",
    location: "Mohammadpur",
    time: "Tomorrow 10:00 AM",
    amount: "৳4,500",
  },
  {
    id: "FX-2848",
    service: "AC gas refill, cassette unit",
    location: "Mirpur 10",
    time: "Nov 26, 2:00 PM",
    amount: "৳2,600",
  },
];

const initialJobs = [
  {
    id: 1,
    name: "Split AC servicing",
    customer: "Sadia Akter",
    location: "Dhanmondi 8",
    status: "On the way",
  },
  {
    id: 2,
    name: "Refrigerator thermostat swap",
    customer: "Imran Rashid",
    location: "Uttara Sector 7",
    status: "In repair",
  },
];

const initialServices = [
  {
    name: "AC servicing and gas refill",
    price: "৳1,200",
    bookings: 148,
    listing: "Approved",
  },
  {
    name: "AC compressor fault repair",
    price: "৳4,500",
    bookings: 41,
    listing: "Approved",
  },
  {
    name: "Window AC deep clean",
    price: "৳900",
    bookings: 63,
    listing: "Approved",
  },
  {
    name: "Refrigerator repair",
    price: "৳1,800",
    bookings: 32,
    listing: "In review",
  },
];

// ========================
// ICON
// ========================

function Icon({
  name,
  size = 18,
}: {
  name: string;
  size?: number;
}) {
  const icons: Record<string, ReactNode> = {
    overview: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </>
    ),
    requests: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
        <circle cx="3" cy="7" r="1" />
      </>
    ),
    services: (
      <>
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 8v8l9 5 9-5V8M12 13v8" />
      </>
    ),
    earnings: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 4 4 5-7" />
      </>
    ),
    profile: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    arrow: <path d="M5 12h14M12 5l7 7-7 7" />,
    wrench: (
      <>
        <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18a3 3 0 0 0 4 4l5.3-5.3a5 5 0 0 0 6.4-6.4L16 13l-4-4z" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    logout: (
      <>
        <path d="M10 17l5-5-5-5" />
        <path d="M15 12H3" />
        <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 9h18M16 14h2" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      {icons[name] || icons.overview}
    </svg>
  );
}

// ========================
// STATUS BADGE
// ========================

function Badge({ text }: { text: string }) {
  const styles: Record<string, string> = {
    "On the way": "border-indigo-500/30 bg-indigo-500/10 text-indigo-400",
    "In repair": "border-violet-500/30 bg-violet-500/10 text-violet-400",
    Completed: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    Approved: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    "In review": "border-amber-500/30 bg-amber-500/10 text-amber-400",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold ${styles[text] || "border-[#253044] bg-[#151e30] text-slate-300"
        }`}
    >
      {text}
    </span>
  );
}

// ========================
// MAIN DASHBOARD
// ========================

export default function TechnicianDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [available, setAvailable] = useState(true);
  const [requests, setRequests] = useState(initialRequests);
  const [jobs, setJobs] = useState(initialJobs);
  const [services, setServices] = useState(initialServices);
  const [search, setSearch] = useState("");
  const [activeMenu, setActiveMenu] = useState("Overview");

  const navItems = [
    { label: "Overview", icon: "overview" },
    { label: "Requests", icon: "requests" },
    { label: "My services", icon: "services" },
    { label: "Earnings", icon: "earnings" },
    { label: "Profile", icon: "profile" },
  ];

  // ========================
  // ACCEPT REQUEST
  // ========================

  function acceptRequest(id: string) {
    const request = requests.find((item) => item.id === id);

    if (!request) return;

    setJobs((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: request.service,
        customer: "New customer",
        location: request.location,
        status: "On the way",
      },
    ]);

    setRequests((prev) => prev.filter((item) => item.id !== id));
  }

  // ========================
  // DECLINE REQUEST
  // ========================

  function declineRequest(id: string) {
    setRequests((prev) => prev.filter((item) => item.id !== id));
  }

  // ========================
  // UPDATE JOB STATUS
  // ========================

  function updateJob(id: number) {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id
          ? {
            ...job,
            status:
              job.status === "On the way"
                ? "In repair"
                : job.status === "In repair"
                  ? "Completed"
                  : "Completed",
          }
          : job
      )
    );
  }

  // ========================
  // SEARCH
  // ========================

  const filteredRequests = requests.filter((request) =>
    `${request.service} ${request.location} ${request.id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredJobs = jobs.filter((job) =>
    `${job.name} ${job.customer} ${job.location} ${job.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredServices = services.filter((service) =>
    `${service.name} ${service.listing}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeJobs = jobs.filter((job) => job.status !== "Completed");
  const completedJobs = jobs.filter((job) => job.status === "Completed");

  // ========================
  // NAVIGATION
  // ========================

  function navigate(label: string) {
    setActiveMenu(label);
    setSidebarOpen(false);

    const sectionId: Record<string, string> = {
      Overview: "overview",
      Requests: "requests",
      "My services": "services",
      Earnings: "earnings",
      Profile: "profile",
    };

    document.getElementById(sectionId[label])?.scrollIntoView({
      behavior: "smooth",
    });
  }

  // ========================
  // UI
  // ========================

  return (
    <div className="min-h-screen bg-[#090e1a] text-white">
      <div className="flex min-h-screen">

        {/* MOBILE OVERLAY */}

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* SIDEBAR */}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col border-r border-[#253044] bg-[#090e1a] transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >
          {/* LOGO */}

          <div className="flex h-[72px] items-center gap-3 border-b border-[#253044] px-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500 text-white">
              <Icon name="wrench" size={19} />
            </div>

            <h1 className="text-lg font-bold tracking-tight">
              FixMate
            </h1>
          </div>

          {/* NAVIGATION */}

          <div className="px-4 pt-5">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
              Technician Panel
            </p>

            <nav className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => navigate(item.label)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${activeMenu === item.label
                    ? "bg-indigo-500/15 text-white"
                    : "text-slate-300 hover:bg-[#151e30] hover:text-white"
                    }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon name={item.icon} size={18} />
                    {item.label}
                  </span>

                  {item.label === "Requests" && requests.length > 0 && (
                    <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] text-indigo-300">
                      {requests.length}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* SIDEBAR USER */}

          <div className="mt-auto border-t border-[#253044] p-4">
            <div className="flex items-center gap-3 rounded-xl bg-[#151e30] p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300">
                RU
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  Rahim Uddin
                </p>

                <p className="text-xs text-slate-400">
                  Technician account
                </p>
              </div>
            </div>

            <button
              onClick={() => alert("Authentication logout will be connected later.")}
              className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 transition hover:bg-[#151e30] hover:text-red-400"
            >
              <Icon name="logout" size={18} />
              Logout
            </button>
          </div>
        </aside>

        {/* MAIN */}

        <main className="min-w-0 flex-1">

          {/* TOPBAR */}

          <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#253044] bg-[#090e1a]/95 px-4 backdrop-blur-md sm:px-6 lg:px-7">

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg border border-[#253044] p-2 text-slate-300 lg:hidden"
              >
                <Icon name="overview" />
              </button>

              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Icon name="search" size={17} />
                </div>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search requests, jobs, services..."
                  className="w-[170px] rounded-xl border border-[#253044] bg-[#151e30] py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-indigo-500 sm:w-[280px] md:w-[360px]"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">

              {/* AVAILABILITY */}

              <button
                onClick={() => setAvailable(!available)}
                className="flex items-center gap-2 rounded-xl border border-[#253044] bg-[#151e30] px-3 py-2 text-xs font-semibold transition hover:bg-[#1d293d]"
              >
                <span
                  className={`h-2 w-2 rounded-full ${available ? "bg-emerald-400" : "bg-red-400"
                    }`}
                />

                <span className="hidden sm:inline">
                  {available ? "Available" : "Unavailable"}
                </span>
              </button>

              {/* NOTIFICATION */}

              <button
                onClick={() => alert("Notifications will be connected later.")}
                className="rounded-xl border border-[#253044] p-2.5 text-slate-300 transition hover:bg-[#151e30]"
              >
                <Icon name="bell" size={18} />
              </button>

              {/* ADD SERVICE */}

              <button
                onClick={() => alert("Add service form will be connected later.")}
                className="flex items-center gap-2 rounded-xl bg-indigo-500 px-3 py-2.5 text-sm font-semibold transition hover:bg-indigo-600 sm:px-4"
              >
                <Icon name="plus" size={18} />
                <span className="hidden sm:inline">Add service</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </header>

          {/* DASHBOARD CONTENT */}

          <div
            id="overview"
            className="mx-auto max-w-[1600px] space-y-6 p-4 sm:p-6 lg:p-7"
          >

            {/* HEADING */}

            <section>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">
                    Technician Dashboard
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    Manage your workload, requests and services.
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#253044] bg-[#151e30] px-4 py-3">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${available ? "bg-emerald-400" : "bg-red-400"
                      }`}
                  />

                  <div>
                    <p className="text-xs font-semibold">
                      {available ? "You're available" : "You're unavailable"}
                    </p>

                    <p className="text-[10px] text-slate-400">
                      Toggle availability anytime
                    </p>
                  </div>
                </div>
              </div>
            </section>


            {/* STATS */}

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Total services",
                  value: services.length.toString(),
                  subtitle: "Your service listings",
                  icon: "services",
                },
                {
                  title: "Pending requests",
                  value: requests.length.toString(),
                  subtitle: "Waiting for your response",
                  icon: "requests",
                },
                {
                  title: "Active jobs",
                  value: activeJobs.length.toString(),
                  subtitle: "Jobs in progress",
                  icon: "clock",
                },
                {
                  title: "Completed jobs",
                  value: completedJobs.length.toString(),
                  subtitle: "Completed in this session",
                  icon: "check",
                },
              ].map((stat, index) => (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 transition hover:border-indigo-500/30"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-slate-400">
                      {stat.title}
                    </p>

                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${index === 0
                        ? "bg-indigo-500/10 text-indigo-400"
                        : index === 1
                          ? "bg-amber-500/10 text-amber-400"
                          : index === 2
                            ? "bg-violet-500/10 text-violet-400"
                            : "bg-emerald-500/10 text-emerald-400"
                        }`}
                    >
                      <Icon name={stat.icon} size={20} />
                    </div>
                  </div>

                  <h3 className="mt-4 text-3xl font-bold tracking-tight">
                    {stat.value}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    {stat.subtitle}
                  </p>
                </div>
              ))}
            </section>
            {/* graph */}
            <section className="rounded-2xl border border-[#e8ecf3] bg-[#112038] p-5 shadow-sm sm:p-6">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold">
                    Monthly Spending
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Your service spending over the last 6 months
                  </p>
                </div>

                <div className="rounded-xl bg-green-50 px-4 py-2">
                  <p className="text-xs text-green-600">
                    This month
                  </p>
                  <p className="text-lg font-bold text-green-700">
                    ৳4,100
                  </p>
                </div>
              </div>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={spendingData}
                    margin={{
                      top: 10,
                      right: 10,
                      left: 0,
                      bottom: 5,
                    }}
                  >
                    <defs>
                      <linearGradient
                        id="spendingGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#16a34a"
                          stopOpacity={0.25}
                        />
                        <stop
                          offset="95%"
                          stopColor="#16a34a"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#e5e7eb"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      dy={10}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      tickFormatter={(value) => `৳${value}`}
                      width={65}
                    />

                    <Tooltip
                      formatter={(value) => [
                        `৳${Number(value).toLocaleString()}`,
                        "Spending",
                      ]}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #e5e7eb",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="amount"
                      stroke="#16a34a"
                      strokeWidth={3}
                      fill="url(#spendingGradient)"
                      activeDot={{
                        r: 6,
                        fill: "#16a34a",
                        stroke: "#ffffff",
                        strokeWidth: 2,
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* REQUESTS + ACTIVE JOBS */}

            <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

              {/* REQUESTS */}

              <div
                id="requests"
                className="scroll-mt-24 rounded-2xl border border-[#253044] bg-[#151e30] p-5"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold">
                      Incoming requests
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      Review new service requests
                    </p>
                  </div>

                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold text-amber-400">
                    {requests.length} waiting
                  </span>
                </div>

                <div className="divide-y divide-[#253044]">
                  {filteredRequests.map((request) => (
                    <div
                      key={request.id}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-semibold leading-5">
                            {request.service}
                          </h4>

                          <p className="mt-1 text-xs text-slate-500">
                            {request.id}
                          </p>
                        </div>

                        <span className="shrink-0 text-sm font-bold">
                          {request.amount}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        <p className="flex items-center gap-2 text-xs text-slate-400">
                          <Icon name="location" size={14} />
                          {request.location}
                        </p>

                        <p className="flex items-center gap-2 text-xs text-slate-400">
                          <Icon name="clock" size={14} />
                          {request.time}
                        </p>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          onClick={() => acceptRequest(request.id)}
                          disabled={!available}
                          className="rounded-lg bg-indigo-500 px-4 py-2 text-xs font-semibold transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Accept
                        </button>

                        <button
                          onClick={() => declineRequest(request.id)}
                          className="rounded-lg border border-[#253044] px-4 py-2 text-xs font-semibold transition hover:bg-[#090e1a]"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}

                  {filteredRequests.length === 0 && (
                    <div className="py-10 text-center">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#090e1a] text-slate-400">
                        <Icon name="requests" size={22} />
                      </div>

                      <p className="mt-3 text-sm font-medium">
                        No requests found
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        New requests will appear here.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* ACTIVE JOBS */}

              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold">
                      Active jobs
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      Track and update your jobs
                    </p>
                  </div>

                  <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-[10px] font-semibold text-indigo-300">
                    {activeJobs.length} active
                  </span>
                </div>

                <div className="divide-y divide-[#253044]">
                  {filteredJobs.map((job) => (
                    <div
                      key={job.id}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-semibold">
                            {job.name}
                          </h4>

                          <p className="mt-1 text-xs text-slate-400">
                            {job.customer}
                          </p>

                          <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                            <Icon name="location" size={13} />
                            {job.location}
                          </p>
                        </div>

                        <Badge text={job.status} />
                      </div>

                      {/* JOB PROGRESS */}

                      <div className="mt-4 grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((step) => {
                          const filled =
                            job.status === "On the way"
                              ? step <= 2
                              : job.status === "In repair"
                                ? step <= 3
                                : step <= 4;

                          return (
                            <div
                              key={step}
                              className={`h-1.5 rounded-full ${filled
                                ? "bg-indigo-500"
                                : "bg-[#253044]"
                                }`}
                            />
                          );
                        })}
                      </div>

                      <button
                        onClick={() => updateJob(job.id)}
                        disabled={job.status === "Completed"}
                        className="mt-4 rounded-lg border border-[#253044] px-3 py-2 text-xs font-semibold transition hover:border-indigo-500/40 hover:bg-[#090e1a] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {job.status === "On the way"
                          ? "Mark as in repair"
                          : job.status === "In repair"
                            ? "Mark as completed"
                            : "Completed"}
                      </button>
                    </div>
                  ))}

                  {filteredJobs.length === 0 && (
                    <div className="py-10 text-center">
                      <p className="text-sm font-medium">
                        No jobs found
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Your accepted jobs will appear here.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* SERVICES */}

            <section
              id="services"
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="text-base font-bold">
                    My services
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    Manage your service listings
                  </p>
                </div>

                <button
                  onClick={() => alert("Service creation form will be connected later.")}
                  className="flex items-center gap-2 rounded-xl bg-indigo-500 px-3 py-2.5 text-xs font-semibold transition hover:bg-indigo-600"
                >
                  <Icon name="plus" size={16} />
                  Add service
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead>
                    <tr className="border-y border-[#253044] bg-[#090e1a]/50 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <th className="px-5 py-4">Service</th>
                      <th className="px-5 py-4">Price</th>
                      <th className="px-5 py-4">Bookings</th>
                      <th className="px-5 py-4">Listing</th>
                      <th className="px-5 py-4 text-right">Manage</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredServices.map((service) => (
                      <tr
                        key={service.name}
                        className="border-b border-[#253044] last:border-0 transition hover:bg-[#090e1a]/40"
                      >
                        <td className="px-5 py-4 text-xs font-semibold">
                          {service.name}
                        </td>

                        <td className="px-5 py-4 text-xs font-semibold">
                          {service.price}
                        </td>

                        <td className="px-5 py-4 text-xs text-slate-400">
                          {service.bookings}
                        </td>

                        <td className="px-5 py-4">
                          <Badge text={service.listing} />
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() =>
                              alert(`Edit ${service.name} will be connected later.`)
                            }
                            className="rounded-lg border border-[#253044] px-3 py-2 text-xs font-semibold transition hover:bg-[#090e1a]"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredServices.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-5 py-8 text-center text-sm text-slate-400"
                        >
                          No services found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-[#253044] px-5 py-3 text-xs text-slate-500 lg:hidden">
                Scroll horizontally to view all services.
              </div>
            </section>

            {/* EARNINGS */}

            <section
              id="earnings"
              className="scroll-mt-24"
            >
              <div className="mb-4">
                <h3 className="text-lg font-bold">
                  Earnings overview
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Your financial summary
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Today's earnings",
                    value: "৳3,800",
                    subtitle: "2 completed jobs",
                    icon: "clock",
                  },
                  {
                    title: "This month",
                    value: "৳42,500",
                    subtitle: "November 2026",
                    icon: "earnings",
                  },
                  {
                    title: "Total earnings",
                    value: "৳3,84,200",
                    subtitle: "Since joining FixMate",
                    icon: "wallet",
                  },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 transition hover:border-indigo-500/30"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-400">
                        {item.title}
                      </p>

                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${index === 0
                          ? "bg-emerald-500/10 text-emerald-400"
                          : index === 1
                            ? "bg-indigo-500/10 text-indigo-400"
                            : "bg-violet-500/10 text-violet-400"
                          }`}
                      >
                        <Icon name={item.icon} size={20} />
                      </div>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold">
                      {item.value}
                    </h3>

                    <p className="mt-2 text-xs text-slate-400">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* PROFILE */}

            <section
              id="profile"
              className="scroll-mt-24 rounded-2xl border border-[#253044] bg-[#151e30] p-5 sm:p-6"
            >
              <div className="mb-5">
                <h3 className="text-lg font-bold">
                  Technician profile
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Your account information
                </p>
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/20 text-xl font-bold text-indigo-300">
                  RU
                </div>

                <div className="flex-1">
                  <h4 className="text-base font-bold">
                    Rahim Uddin
                  </h4>

                  <p className="mt-1 text-sm text-slate-400">
                    AC Technician
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Technician ID: TECH-001
                  </p>
                </div>

                <button
                  onClick={() => alert("Profile editing will be connected later.")}
                  className="rounded-xl border border-[#253044] px-4 py-3 text-sm font-semibold transition hover:bg-[#090e1a]"
                >
                  Edit profile
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#253044] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-500">
                    Account type
                  </p>

                  <p className="mt-2 text-sm font-medium">
                    Technician
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Availability
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-sm font-medium">
                    <span
                      className={`h-2 w-2 rounded-full ${available ? "bg-emerald-400" : "bg-red-400"
                        }`}
                    />

                    {available ? "Available" : "Unavailable"}
                  </p>
                </div>
              </div>
            </section>

            {/* FOOTER */}

            <footer className="border-t border-[#253044] py-5 text-center text-xs text-slate-500">
              © 2026 FixMate. All rights reserved.
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
