
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";

import { authClient } from "@/lib/auth-client";
import { apiGet, getApiErrorMessage } from "@/lib/api";
import { formatUsd } from "@/lib/utils";

type Booking = {
  id: string;
  remoteId: string;
  service: string;
  technician: string;
  date: string;
  amount: string;
  status: string;
};

type ApiBooking = {
  _id: string;
  serviceName?: string;
  day?: string;
  time?: string;
  price?: number | null;
  finalAmount?: number | null;
  status?: string;
  technicianName?: string | null;
};

const STATUS_LABELS: Record<string, string> = {
  requested: "Requested",
  accepted: "Accepted",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
  rejected: "Rejected",
};

function formatStatus(status?: string): string {
  const key = (status || "requested").toLowerCase().replace(/-/g, "_");
  return STATUS_LABELS[key] || "Requested";
}

function toBooking(item: ApiBooking): Booking {
  const amount = item.finalAmount ?? item.price;

  return {
    id: `BK-${item._id.slice(-6).toUpperCase()}`,
    remoteId: item._id,
    service: item.serviceName || "Repair service",
    technician: item.technicianName || "Not assigned",
    date: item.day
      ? `${item.day}${item.time ? ` · ${item.time}` : ""}`
      : "Date not set",
    amount: amount != null ? formatUsd(Number(amount)) : "USD",
    status: formatStatus(item.status),
  };
}

const ACTIVE_STATUSES = ["Requested", "Accepted", "In Progress"];

const PROGRESS_BY_STATUS: Record<string, number> = {
  Requested: 20,
  Accepted: 45,
  "In Progress": 70,
  Completed: 100,
};

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    "In Progress": "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Completed: "bg-green-500/10 text-green-400 border-green-500/20",
    Requested: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Accepted: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    Rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
        styles[status] ||
        "border-[#293449] bg-[#293449]/30 text-[#94A3B8]"
      }`}
    >
      {status}
    </span>
  );
}

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h2 className="text-lg font-bold text-[#F8FAFC]">{title}</h2>
      <p className="mt-1 text-sm text-[#94A3B8]">{description}</p>
    </div>
  );
}

export default function CustomerDashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <CustomerDashboardContent />
    </Suspense>
  );
}

function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="h-44 animate-pulse rounded-2xl border border-[#293449] bg-[#151D2E]" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="h-36 animate-pulse rounded-2xl border border-[#293449] bg-[#151D2E]"
          />
        ))}
      </div>
    </div>
  );
}

function CustomerDashboardContent() {
  const { data: session } = authClient.useSession();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadBookings = async () => {
      try {
        const data = await apiGet<{
          success: boolean;
          items?: ApiBooking[];
        }>("/api/bookings/my");

        if (cancelled) return;
        setBookings((data.items || []).map(toBooking));
      } catch (error) {
        if (cancelled) return;
        setLoadError(
          getApiErrorMessage(error, "Could not load your bookings.")
        );
      } finally {
        if (!cancelled) setLoaded(true);
      }
    };

    loadBookings();

    return () => {
      cancelled = true;
    };
  }, []);

  const activeBookings = bookings.filter((booking) =>
    ACTIVE_STATUSES.includes(booking.status)
  );
  const activeBooking = activeBookings[0];
  const completedCount = bookings.filter(
    (booking) => booking.status === "Completed"
  ).length;

  const stats = [
    {
      title: "Total Requests",
      value: String(bookings.length).padStart(2, "0"),
      description: "All service requests",
      icon: "📋",
      color: "bg-indigo-500/10 text-indigo-400",
    },
    {
      title: "Active Jobs",
      value: String(activeBookings.length).padStart(2, "0"),
      description: "Currently in progress",
      icon: "🔧",
      color: "bg-amber-500/10 text-amber-400",
    },
    {
      title: "Completed Jobs",
      value: String(completedCount).padStart(2, "0"),
      description: "Successfully completed",
      icon: "✓",
      color: "bg-green-500/10 text-green-400",
    },
  ];

  const recentBookings = bookings.slice(0, 4);
  const progress = activeBooking
    ? PROGRESS_BY_STATUS[activeBooking.status] ?? 20
    : 0;

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-[#293449] bg-[#151D2E] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-sm font-medium text-[#A5B4FC]">
            Welcome Back!
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
            Hello, {session?.user?.name || "there"} 👋
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#94A3B8]">
            Manage your repair requests, track active jobs and keep
            everything organized from your dashboard.
          </p>
        </div>

        {/* Dashboard Buttons */}
          <div className="flex shrink-0 flex-col gap-3">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5558E8]"
            >
              <span className="text-lg">+</span>
              Book a Service
            </Link>
            <Link
              href="/dashboard/customer-dashboard/payments"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-5 py-3 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
            >
              <span>$</span>
              Pay Out
              <span>→</span>
            </Link>
          </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 transition hover:border-[#6366F1]/50 sm:p-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#94A3B8]">
                {stat.title}
              </p>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${stat.color}`}
              >
                {stat.icon}
              </div>
            </div>

            <h3 className="mt-5 text-3xl font-bold text-[#F8FAFC]">
              {stat.value}
            </h3>

            <p className="mt-2 text-xs text-[#64748B]">
              {stat.description}
            </p>
          </div>
        ))}
      </section>

      {loadError ? (
        <p
          role="alert"
          className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300"
        >
          {loadError}
        </p>
      ) : null}

      {/* Active Job */}
      <section className="space-y-4">
        <SectionHeading
          title="Active Job"
          description="Track your currently ongoing repair service."
        />

        {activeBooking ? (
          <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-2xl">
                  🔧
                </div>

                <div>
                  <h3 className="font-semibold text-[#F8FAFC]">
                    {activeBooking.service}
                  </h3>

                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Booking ID: {activeBooking.id}
                  </p>

                  <p className="mt-2 text-sm text-[#94A3B8]">
                    Technician: {activeBooking.technician}
                  </p>
                </div>
              </div>

              <StatusBadge status={activeBooking.status} />
            </div>

            {/* Progress */}
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-sm font-semibold text-[#F8FAFC]">
                  Repair Progress
                </h4>

                <span className="text-sm font-semibold text-[#A5B4FC]">
                  {progress}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#293449]">
                <div
                  className="h-full rounded-full bg-[#6366F1] transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-sm text-white">
                    ✓
                  </div>
                  <p className="mt-2 text-xs text-[#94A3B8]">Requested</p>
                </div>

                <div>
                  <div
                    className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm text-white ${
                      progress >= 45 ? "bg-green-500" : "bg-[#293449]"
                    }`}
                  >
                    {progress >= 45 ? "✓" : "2"}
                  </div>
                  <p className="mt-2 text-xs text-[#94A3B8]">Accepted</p>
                </div>

                <div>
                  <div
                    className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm text-white ${
                      progress >= 70 ? "bg-green-500" : "bg-[#6366F1]"
                    }`}
                  >
                    {progress >= 70 ? "✓" : "3"}
                  </div>
                  <p className="mt-2 text-xs font-medium text-[#A5B4FC]">
                    In Progress
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#293449] pt-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs text-[#94A3B8]">
                  Estimated Amount
                </p>
                <p className="mt-1 text-lg font-bold text-[#F8FAFC]">
                  {activeBooking.amount}
                </p>
              </div>

              <Link
                href="/dashboard/customer-dashboard/bookings"
                className="inline-flex items-center justify-center rounded-xl border border-[#6366F1]/40 px-5 py-3 text-sm font-semibold text-[#A5B4FC] transition hover:bg-[#6366F1]/10"
              >
                View Booking Details →
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-8 text-center">
            <p className="font-semibold text-[#F8FAFC]">
              {loaded ? "No active repair right now" : "Loading your repairs..."}
            </p>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Book a service to see live repair progress here.
            </p>
            <Link
              href="/services"
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5558E8]"
            >
              Book a Service →
            </Link>
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section className="space-y-4">
        <SectionHeading
          title="Quick Actions"
          description="Quickly access your important dashboard features."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <Link
            href="/services"
            className="group rounded-2xl border border-[#293449] bg-[#151D2E] p-5 transition hover:border-[#6366F1]/60"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-xl text-indigo-400">
              +
            </div>

            <h3 className="mt-4 font-semibold text-[#F8FAFC]">
              Book a Service
            </h3>

            <p className="mt-2 text-sm text-[#94A3B8]">
              Find a repair service for your device.
            </p>

            <p className="mt-4 text-sm font-medium text-[#A5B4FC]">
              Explore Services →
            </p>
          </Link>

          <Link
            href="/dashboard/customer-dashboard/bookings"
            className="group rounded-2xl border border-[#293449] bg-[#151D2E] p-5 transition hover:border-[#6366F1]/60"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-xl text-amber-400">
              📋
            </div>

            <h3 className="mt-4 font-semibold text-[#F8FAFC]">
              My Bookings
            </h3>

            <p className="mt-2 text-sm text-[#94A3B8]">
              Check your repair requests and their status.
            </p>

            <p className="mt-4 text-sm font-medium text-[#A5B4FC]">
              View Bookings →
            </p>
          </Link>

          <Link
            href="/dashboard/customer-dashboard/payments"
            className="group rounded-2xl border border-[#293449] bg-[#151D2E] p-5 transition hover:border-[#6366F1]/60"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/10 text-xl text-green-400">
              $
            </div>

            <h3 className="mt-4 font-semibold text-[#F8FAFC]">
              Payments
            </h3>

            <p className="mt-2 text-sm text-[#94A3B8]">
              Review your payment history and transactions.
            </p>

            <p className="mt-4 text-sm font-medium text-[#A5B4FC]">
              View Payments →
            </p>
          </Link>
        </div>
      </section>

      {/* Recent Bookings */}
      <section className="overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#293449] p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              Recent Bookings
            </h2>

            <p className="mt-1 text-sm text-[#94A3B8]">
              Your latest service requests.
            </p>
          </div>

          <Link
            href="/dashboard/customer-dashboard/bookings"
            className="text-sm font-semibold text-[#A5B4FC] transition hover:text-white"
          >
            View All →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-[#090F1D]/60">
              <tr className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                <th className="px-6 py-4">Booking ID</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Technician</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#293449]">
              {recentBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="transition hover:bg-[#090F1D]/40"
                >
                  <td className="px-6 py-5 text-sm font-medium text-[#A5B4FC]">
                    {booking.id}
                  </td>

                  <td className="px-6 py-5 text-sm font-medium text-[#F8FAFC]">
                    {booking.service}
                  </td>

                  <td className="px-6 py-5 text-sm text-[#94A3B8]">
                    {booking.technician}
                  </td>

                  <td className="px-6 py-5 text-sm text-[#94A3B8]">
                    {booking.date}
                  </td>

                  <td className="px-6 py-5 text-sm font-semibold text-[#F8FAFC]">
                    {booking.amount}
                  </td>

                  <td className="px-6 py-5">
                    <StatusBadge status={booking.status} />
                  </td>
                </tr>
              ))}

              {recentBookings.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm text-[#94A3B8]"
                  >
                    {loaded
                      ? "You have no bookings yet."
                      : "Loading your bookings..."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
