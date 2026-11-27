
"use client";

import { useMemo, useState } from "react";
import {
  Users,
  CalendarCheck,
  Wrench,
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Check,
  X,
  RotateCcw,
} from "lucide-react";

type Approval = {
  id: number;
  title: string;
  technician: string;
  category: string;
  date: string;
  status: "Pending" | "Approved" | "Rejected";
};

const initialApprovals: Approval[] = [
  {
    id: 1,
    title: "Inverter AC PCB Repair",
    technician: "Rahim Uddin",
    category: "AC Repair",
    date: "Nov 20, 2026",
    status: "Pending",
  },
  {
    id: 2,
    title: "Gaming Laptop Thermal Repaste",
    technician: "Nusrat Jahan",
    category: "Laptop Repair",
    date: "Nov 21, 2026",
    status: "Pending",
  },
  {
    id: 3,
    title: "Smart TV Software Reset",
    technician: "Imran Khan",
    category: "TV Repair",
    date: "Nov 22, 2026",
    status: "Pending",
  },
];

const revenueData = [
  { month: "Jul", amount: 35000 },
  { month: "Aug", amount: 48000 },
  { month: "Sep", amount: 42000 },
  { month: "Oct", amount: 65000 },
  { month: "Nov", amount: 55000 },
  { month: "Dec", amount: 78000 },
];

const bookingData = [
  { label: "Completed", value: 450, color: "bg-green-500" },
  { label: "In Progress", value: 180, color: "bg-indigo-500" },
  { label: "Pending", value: 120, color: "bg-amber-500" },
  { label: "Cancelled", value: 50, color: "bg-red-500" },
];

function StatusBadge({ status }: { status: Approval["status"] }) {
  const styles = {
    Pending: "bg-amber-500/10 text-amber-400",
    Approved: "bg-green-500/10 text-green-400",
    Rejected: "bg-red-500/10 text-red-400",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}

function RevenueChart() {
  const [selectedMonth, setSelectedMonth] = useState("Dec");

  const selectedData = revenueData.find(
    (item) => item.month === selectedMonth
  );

  const maxAmount = Math.max(...revenueData.map((item) => item.amount));

  return (
    <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 sm:p-6">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Revenue Overview</h2>
          <p className="mt-1 text-sm text-slate-400">
            Monthly platform revenue
          </p>
        </div>

        <div className="rounded-lg border border-[#293449] bg-[#101827] px-3 py-2 text-sm text-slate-300">
          {selectedMonth} 2026
        </div>
      </div>

      <div className="mb-5 rounded-xl bg-[#101827] p-4">
        <p className="text-sm text-slate-400">Selected Month Revenue</p>
        <h3 className="mt-1 text-2xl font-bold">
          USD{selectedData?.amount.toLocaleString("en-IN")}
        </h3>
      </div>

      <div className="flex h-56 items-end justify-between gap-3 border-b border-l border-[#293449] px-2 pb-2">
        {revenueData.map((item) => {
          const height = (item.amount / maxAmount) * 100;
          const active = selectedMonth === item.month;

          return (
            <button
              key={item.month}
              onClick={() => setSelectedMonth(item.month)}
              className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
              title={`${item.month}: USD ${item.amount.toLocaleString("en-IN")}`}
            >
              <div className="flex h-full w-full items-end justify-center">
                <div
                  className={`w-full max-w-12 rounded-t-lg transition-all duration-300 ${
                    active
                      ? "bg-indigo-400"
                      : "bg-indigo-600/60 group-hover:bg-indigo-500"
                  }`}
                  style={{ height: `${height}%` }}
                />
              </div>

              <span
                className={`text-xs ${
                  active ? "font-bold text-indigo-400" : "text-slate-400"
                }`}
              >
                {item.month}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
        <span className="h-2 w-2 rounded-full bg-indigo-500" />
        Monthly Revenue
      </div>
    </div>
  );
}

function BookingOverview() {
  const total = bookingData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 sm:p-6">
      <h2 className="text-lg font-bold">Booking Overview</h2>
      <p className="mt-1 text-sm text-slate-400">
        Current booking statistics
      </p>

      <div className="my-7 flex justify-center">
        <div
          className="flex h-44 w-44 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(
              #22c55e 0% 56.25%,
              #6366f1 56.25% 78.75%,
              #f59e0b 78.75% 93.75%,
              #ef4444 93.75% 100%
            )`,
          }}
        >
          <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#151e30]">
            <span className="text-3xl font-bold">{total}</span>
            <span className="text-xs text-slate-400">Total Bookings</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {bookingData.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className={`h-3 w-3 rounded-full ${item.color}`} />
              <span className="text-sm text-slate-300">{item.label}</span>
            </div>
            <span className="text-sm font-semibold">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [approvals, setApprovals] = useState(initialApprovals);

  const pendingCount = useMemo(
    () => approvals.filter((item) => item.status === "Pending").length,
    [approvals]
  );

  const handleApproval = (id: number, status: "Approved" | "Rejected") => {
    setApprovals((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const handleUndo = (id: number) => {
    setApprovals((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: "Pending" } : item
      )
    );
  };

  const stats = [
    {
      title: "Total Users",
      value: "1,248",
      change: "+12.5%",
      icon: Users,
      color: "bg-indigo-500/10 text-indigo-400",
      positive: true,
    },
    {
      title: "Total Bookings",
      value: "800",
      change: "+8.2%",
      icon: CalendarCheck,
      color: "bg-green-500/10 text-green-400",
      positive: true,
    },
    {
      title: "Active Services",
      value: "156",
      change: "+5.4%",
      icon: Wrench,
      color: "bg-amber-500/10 text-amber-400",
      positive: true,
    },
    {
      title: "Total Revenue",
      value: "USD 3,25,000",
      change: "+15.8%",
      icon: Wallet,
      color: "bg-purple-500/10 text-purple-400",
      positive: true,
    },
  ];

  return (
    <div className="space-y-7">
      {/* Welcome */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Welcome back, Admin!</h2>
          <p className="mt-2 text-sm text-slate-400">
            Here&apos;s what&apos;s happening with your platform today.
          </p>
        </div>

        <div className="rounded-xl border border-[#293449] bg-[#151e30] px-4 py-3 text-sm text-slate-300">
          November 2026
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const ChangeIcon = stat.positive ? TrendingUp : TrendingDown;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#253044] bg-[#151e30] p-5"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <span className="flex items-center gap-1 text-xs font-semibold text-green-400">
                  <ChangeIcon size={14} />
                  {stat.change}
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-400">{stat.title}</p>
              <h3 className="mt-1 text-2xl font-bold">{stat.value}</h3>
              <p className="mt-2 text-xs text-slate-500">
                Compared to last month
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <RevenueChart />
        </div>

        <div className="xl:col-span-2">
          <BookingOverview />
        </div>
      </div>

      {/* Service Approvals */}
      <section className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#253044] p-5 sm:p-6">
          <div>
            <h2 className="text-lg font-bold">Service Approvals</h2>
            <p className="mt-1 text-sm text-slate-400">
              Review technician service submissions
            </p>
          </div>

          <span className="rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400">
            {pendingCount} Pending
          </span>
        </div>

        <div className="divide-y divide-[#253044]">
          {approvals.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-semibold">{item.title}</h3>
                  <StatusBadge status={item.status} />
                </div>

                <p className="mt-2 text-sm text-slate-400">
                  Technician: {item.technician}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {item.category} · Submitted {item.date}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {item.status === "Pending" ? (
                  <>
                    <button
                      onClick={() => handleApproval(item.id, "Approved")}
                      className="flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-500"
                    >
                      <Check size={15} />
                      Approve
                    </button>

                    <button
                      onClick={() => handleApproval(item.id, "Rejected")}
                      className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500/20"
                    >
                      <X size={15} />
                      Reject
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => handleUndo(item.id)}
                    className="flex items-center gap-2 rounded-lg border border-[#293449] px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-[#101827]"
                  >
                    <RotateCcw size={14} />
                    Undo
                  </button>
                )}
              </div>
            </div>
          ))}

          {approvals.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-400">
              No service submissions found.
            </div>
          )}
        </div>
      </section>

      {/* Footer note */}
      <div className="flex items-center justify-between rounded-xl border border-[#253044] bg-[#151e30] p-4">
        <p className="text-xs text-slate-400">
          FixMate Admin Dashboard
        </p>
        <span className="flex items-center gap-1 text-xs text-indigo-400">
          Overview <ArrowUpRight size={14} />
        </span>
      </div>
    </div>
  );
}
