
"use client";

import { useEffect, useMemo, useState } from "react";
import { apiGet, getApiErrorMessage } from "@/lib/api";
import { toast } from "sonner";
import {
  Search,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  MapPin,
  User,
  Wrench,
  CreditCard,
  X,
} from "lucide-react";

type BookingStatus =
  | "Pending"
  | "Accepted"
  | "In Progress"
  | "Completed"
  | "Cancelled";

type PaymentStatus = "Paid" | "Unpaid";

type Booking = {
  id: string;
  customer: string;
  email: string;
  technician: string;
  service: string;
  category: string;
  date: string;
  time: string;
  location: string;
  amount: number;
  status: BookingStatus;
  payment: PaymentStatus;
};

type ApiBooking = {
  _id: string;
  customerName?: string;
  customerEmail?: string;
  technicianName?: string | null;
  serviceTitle?: string;
  category?: string | null;
  preferredDate?: string;
  day?: string;
  time?: string;
  address?: string;
  finalAmount?: number;
  basePrice?: number;
  price?: number;
  status?: string;
  paymentStatus?: string;
  payment?: string;
};

function formatBookingDate(value?: string): string {
  if (!value) return "Date not set";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function toBooking(item: ApiBooking): Booking {
  const status = (item.status || "").toLowerCase().replace(/-/g, "_");

  return {
    id: `FM-${item._id.slice(-6).toUpperCase()}`,
    customer: item.customerName || "Customer",
    email: item.customerEmail || "",
    technician: item.technicianName || "Not assigned",
    service: item.serviceTitle || "Repair service",
    category: item.category || "General",
    date: formatBookingDate(item.preferredDate || item.day),
    time: item.time || "Not set",
    location: item.address || "Not provided",
    amount: Number(item.finalAmount ?? item.basePrice ?? item.price ?? 0),
    status:
      status === "completed"
        ? "Completed"
        : status === "in_progress"
          ? "In Progress"
          : status === "accepted"
            ? "Accepted"
            : status === "cancelled" || status === "rejected"
              ? "Cancelled"
              : "Pending",
    payment:
      (item.paymentStatus || item.payment || "").toLowerCase() === "paid"
        ? "Paid"
        : "Unpaid",
  };
}

function StatusBadge({ status }: { status: BookingStatus }) {
  const styles: Record<BookingStatus, string> = {
    Pending: "bg-blue-500/10 text-blue-400",
    Accepted: "bg-indigo-500/10 text-indigo-400",
    "In Progress": "bg-amber-500/10 text-amber-400",
    Completed: "bg-green-500/10 text-green-400",
    Cancelled: "bg-red-500/10 text-red-400",
  };

  return (
    <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}

function PaymentBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${status === "Paid"
          ? "bg-green-500/10 text-green-400"
          : "bg-amber-500/10 text-amber-400"
        }`}
    >
      {status}
    </span>
  );
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadBookings = async () => {
      try {
        const data = await apiGet<{ success: boolean; items?: ApiBooking[] }>(
          "/api/admin/bookings"
        );

        if (cancelled) return;

        setBookings((data.items || []).map(toBooking));
      } catch (err) {
        if (cancelled) return;

        const message = getApiErrorMessage(
          err,
          "Could not load bookings."
        );

        setError(message);
        toast.error(message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadBookings();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        booking.id.toLowerCase().includes(searchText) ||
        booking.customer.toLowerCase().includes(searchText) ||
        booking.technician.toLowerCase().includes(searchText) ||
        booking.service.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || booking.status === statusFilter;

      const matchesPayment =
        paymentFilter === "All" || booking.payment === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [bookings, search, statusFilter, paymentFilter]);

  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter(
    (booking) => booking.status === "Pending"
  ).length;
  const completedBookings = bookings.filter(
    (booking) => booking.status === "Completed"
  ).length;
  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  const stats = [
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: CalendarDays,
      color: "bg-indigo-500/10 text-indigo-400",
    },
    {
      title: "Pending Bookings",
      value: pendingBookings,
      icon: Clock,
      color: "bg-amber-500/10 text-amber-400",
    },
    {
      title: "Completed Bookings",
      value: completedBookings,
      icon: CheckCircle2,
      color: "bg-green-500/10 text-green-400",
    },
    {
      title: "Cancelled Bookings",
      value: cancelledBookings,
      icon: XCircle,
      color: "bg-red-500/10 text-red-400",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div>
        <h2 className="text-2xl font-bold">All Bookings</h2>
        <p className="mt-2 text-sm text-slate-400">
          Monitor and manage all platform service bookings.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
        >
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#253044] bg-[#151e30] p-5"
            >
              <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}>
                <Icon size={22} />
              </div>

              <p className="text-sm text-slate-400">{stat.title}</p>
              <h3 className="mt-1 text-2xl font-bold">{stat.value}</h3>
            </div>
          );
        })}
      </div>

      {/* Booking Table */}
      <section className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
        <div className="border-b border-[#253044] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold">Booking Management</h3>
              <p className="mt-1 text-sm text-slate-400">
                {filteredBookings.length} bookings found
              </p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative md:col-span-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search booking, customer, service..."
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="All">All Booking Status</option>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="All">All Payment Status</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-[#101827] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">Booking ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Service / Technician</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#253044]">
              {loading && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-sm text-slate-400"
                  >
                    Loading bookings...
                  </td>
                </tr>
              )}

              {!loading && filteredBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="transition hover:bg-[#1c2940]/50"
                >
                  <td className="px-6 py-4 text-sm font-semibold text-indigo-400">
                    {booking.id}
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold">{booking.customer}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {booking.email}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm font-medium">{booking.service}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {booking.technician}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-300">{booking.date}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {booking.time}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm font-semibold">
                    ${booking.amount.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={booking.status} />
                  </td>

                  <td className="px-6 py-4">
                    <PaymentBadge status={booking.payment} />
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="rounded-lg border border-[#293449] p-2 text-slate-400 transition hover:bg-[#293449] hover:text-white"
                      aria-label={`View ${booking.id}`}
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {!loading && filteredBookings.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-sm text-slate-400"
                  >
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[#293449] bg-[#151e30] p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold">Booking Details</h3>
                <p className="mt-1 text-sm text-indigo-400">
                  {selectedBooking.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedBooking(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-[#293449] hover:text-white"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400">
                  <Wrench size={21} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Service</p>
                  <p className="font-semibold">{selectedBooking.service}</p>
                  <p className="text-xs text-slate-400">
                    {selectedBooking.category}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="flex items-center gap-2 text-xs text-slate-500">
                    <User size={14} /> Customer
                  </p>
                  <p className="mt-1 text-sm">{selectedBooking.customer}</p>
                  <p className="mt-1 break-all text-xs text-slate-500">
                    {selectedBooking.email}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-xs text-slate-500">
                    <Wrench size={14} /> Technician
                  </p>
                  <p className="mt-1 text-sm">{selectedBooking.technician}</p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-xs text-slate-500">
                    <CalendarDays size={14} /> Date
                  </p>
                  <p className="mt-1 text-sm">{selectedBooking.date}</p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={14} /> Time
                  </p>
                  <p className="mt-1 text-sm">{selectedBooking.time}</p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-xs text-slate-500">
                    <MapPin size={14} /> Location
                  </p>
                  <p className="mt-1 text-sm">{selectedBooking.location}</p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-xs text-slate-500">
                    <CreditCard size={14} /> Amount
                  </p>
                  <p className="mt-1 text-sm font-semibold text-indigo-400">
                    ${selectedBooking.amount.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#101827] p-4">
                <div>
                  <p className="mb-2 text-xs text-slate-500">Booking Status</p>
                  <StatusBadge status={selectedBooking.status} />
                </div>

                <div>
                  <p className="mb-2 text-xs text-slate-500">Payment Status</p>
                  <PaymentBadge status={selectedBooking.payment} />
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedBooking(null)}
              className="mt-6 w-full rounded-xl border border-[#293449] py-3 text-sm font-semibold text-slate-300 transition hover:bg-[#101827]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
