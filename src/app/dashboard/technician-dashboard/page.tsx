
"use client";

import { useState } from "react";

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

const services = [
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

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const icons: Record<string, string> = {
    overview: "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
    requests: "M4 7h16 M4 12h16 M4 17h16 M5 5l-2 2 2 2",
    services: "M12 3l9 5-9 5-9-5 9-5z M3 8v8l9 5 9-5V8 M12 13v8",
    earnings: "M3 3v18h18 M7 14l4-4 4 4 5-7",
    profile: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35",
    bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4",
    plus: "M12 5v14 M5 12h14",
    location: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    clock: "M12 8v4l3 2 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z",
    arrow: "M5 12h14 M12 5l7 7-7 7",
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

function Badge({ text }: { text: string }) {
  const styles: Record<string, string> = {
    "On the way": "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
    "In repair": "bg-violet-500/10 text-violet-400 border-violet-500/30",
    Completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    Approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    "In review": "bg-amber-500/10 text-amber-400 border-amber-500/30",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
        styles[text] || "border-[#253044] bg-[#151e30] text-slate-300"
      }`}
    >
      {text}
    </span>
  );
}

export default function TechnicianDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [available, setAvailable] = useState(true);
  const [requests, setRequests] = useState(initialRequests);
  const [jobs, setJobs] = useState(initialJobs);
  const [search, setSearch] = useState("");

  const navItems = [
    { label: "Overview", icon: "overview" },
    { label: "Requests", icon: "requests", count: "3" },
    { label: "My services", icon: "services" },
    { label: "Earnings", icon: "earnings" },
    { label: "Profile", icon: "profile" },
  ];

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

  function declineRequest(id: string) {
    setRequests((prev) => prev.filter((item) => item.id !== id));
  }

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

  const filteredRequests = requests.filter((request) =>
    `${request.service} ${request.location} ${request.id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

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
              Technician
            </p>

            <nav className="space-y-1">
              {navItems.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                    index === 0
                      ? "bg-indigo-500/15 text-white"
                      : "text-slate-300 hover:bg-[#151e30] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon name={item.icon} size={18} />
                    {item.label}
                  </span>

                  {item.count && (
                    <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] text-indigo-300">
                      {item.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* User */}
          <div className="mt-auto border-t border-[#253044] p-4">
            <div className="flex items-center gap-3 rounded-xl bg-[#151e30] p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300">
                RU
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Rahim Uddin</p>
                <p className="text-xs text-slate-400">Technician account</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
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
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search jobs and services"
                  className="w-[280px] rounded-xl border border-[#253044] bg-[#151e30] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-indigo-500 md:w-[360px]"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">

              {/* Availability */}
              <button
                onClick={() => setAvailable(!available)}
                className="flex items-center gap-2 rounded-xl border border-[#253044] bg-[#151e30] px-3 py-2 text-xs font-semibold transition hover:bg-[#1d293d]"
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    available ? "bg-emerald-400" : "bg-red-400"
                  }`}
                />
                <span className="hidden sm:inline">
                  {available ? "Available" : "Unavailable"}
                </span>
              </button>

              <button className="rounded-xl border border-[#253044] p-2.5 text-slate-300 transition hover:bg-[#151e30]">
                <Icon name="bell" size={18} />
              </button>

              <button className="flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold transition hover:bg-indigo-600">
                <Icon name="plus" size={18} />
                <span className="hidden sm:inline">Add service</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </header>

          {/* Dashboard */}
          <div className="mx-auto max-w-[1600px] space-y-5 p-4 sm:p-6 lg:p-7">

            {/* Heading */}
            <section>
              <h2 className="text-2xl font-bold tracking-tight">
                Today&apos;s workload
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                {requests.length} new requests and {jobs.filter((j) => j.status !== "Completed").length} jobs in progress.
              </p>
            </section>

            {/* Stats */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Total services",
                  value: "8",
                  subtitle: "6 approved, 2 in review",
                },
                {
                  title: "Pending requests",
                  value: requests.length.toString(),
                  subtitle: "Reply within 30 min",
                },
                {
                  title: "Active jobs",
                  value: jobs.filter((j) => j.status !== "Completed").length.toString(),
                  subtitle: "Next: Dhanmondi 8",
                },
                {
                  title: "Completed jobs",
                  value: "312",
                  subtitle: "4.9 average rating",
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

                  <p className="mt-2 text-xs text-slate-400">
                    {stat.subtitle}
                  </p>
                </div>
              ))}
            </section>

            {/* Requests and active jobs */}
            <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

              {/* Incoming requests */}
              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-base font-bold">Incoming requests</h3>

                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold text-amber-400">
                    {requests.length} waiting
                  </span>
                </div>

                <div className="divide-y divide-[#253044]">
                  {filteredRequests.map((request) => (
                    <div key={request.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-sm font-semibold">
                          {request.service}
                        </h4>

                        <span className="shrink-0 text-sm font-bold">
                          {request.amount}
                        </span>
                      </div>

                      <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                        <Icon name="location" size={13} />
                        {request.location} · {request.time}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex gap-2">
                          <button
                            onClick={() => acceptRequest(request.id)}
                            className="rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold transition hover:bg-indigo-600"
                          >
                            Accept
                          </button>

                          <button
                            onClick={() => declineRequest(request.id)}
                            className="rounded-lg border border-[#253044] px-3 py-2 text-xs font-semibold transition hover:bg-[#090e1a]"
                          >
                            Decline
                          </button>
                        </div>

                        <span className="text-[10px] text-slate-400">
                          {request.id}
                        </span>
                      </div>
                    </div>
                  ))}

                  {filteredRequests.length === 0 && (
                    <p className="py-8 text-center text-sm text-slate-400">
                      No requests found.
                    </p>
                  )}
                </div>
              </div>

              {/* Active jobs */}
              <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-base font-bold">Active jobs</h3>

                  <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-[10px] font-semibold text-indigo-300">
                    {jobs.filter((j) => j.status !== "Completed").length} in progress
                  </span>
                </div>

                <div className="divide-y divide-[#253044]">
                  {jobs.map((job) => (
                    <div key={job.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-semibold">
                            {job.name}
                          </h4>

                          <p className="mt-1 text-xs text-slate-400">
                            {job.customer} · {job.location}
                          </p>
                        </div>

                        <Badge text={job.status} />
                      </div>

                      {/* Progress */}
                      <div className="mt-3 grid grid-cols-4 gap-1.5">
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
                              className={`h-1 rounded-full ${
                                filled ? "bg-indigo-500" : "bg-[#253044]"
                              }`}
                            />
                          );
                        })}
                      </div>

                      <button
                        onClick={() => updateJob(job.id)}
                        disabled={job.status === "Completed"}
                        className="mt-3 rounded-lg border border-[#253044] px-3 py-2 text-xs font-semibold transition hover:border-indigo-500/40 hover:bg-[#090e1a] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {job.status === "On the way"
                          ? "Mark as in repair"
                          : job.status === "In repair"
                          ? "Mark as completed"
                          : "Job completed"}
                      </button>
                    </div>
                  ))}

                  {jobs.length === 0 && (
                    <p className="py-8 text-center text-sm text-slate-400">
                      No active jobs.
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Services table */}
            <section className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <h3 className="text-base font-bold">My services</h3>

                <p className="text-xs text-slate-400">
                  Admins approve new listings before customers see them
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead>
                    <tr className="border-b border-[#253044] text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <th className="px-5 py-3">Service</th>
                      <th className="px-5 py-3">Price</th>
                      <th className="px-5 py-3">Bookings</th>
                      <th className="px-5 py-3">Listing</th>
                      <th className="px-5 py-3 text-right">Manage</th>
                    </tr>
                  </thead>

                  <tbody>
                    {services.map((service) => (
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
                          <button className="rounded-lg border border-[#253044] px-3 py-2 text-xs font-semibold transition hover:bg-[#090e1a]">
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-[#253044] px-5 py-3 text-xs text-slate-500 lg:hidden">
                Scroll horizontally to view all services.
              </div>
            </section>

            {/* Earnings */}
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                { title: "Today's earnings", value: "৳3,800", subtitle: "2 completed jobs" },
                { title: "This month", value: "৳42,500", subtitle: "November 2026" },
                { title: "Total earnings", value: "৳3,84,200", subtitle: "Since joining FixMate" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#253044] bg-[#151e30] p-5"
                >
                  <p className="text-xs text-slate-400">{item.title}</p>

                  <h3 className="mt-2 text-2xl font-bold">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    {item.subtitle}
                  </p>
                </div>
              ))}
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
