
"use client";

import { useEffect, useState } from "react";
import { apiGet, getApiErrorMessage } from "@/lib/api";
import { formatTaka } from "@/lib/utils";

type Booking = {
  id: string;
  service: string;
  technician: string;
  date: string;
  amount: string;
  status: string;
  payment: string;
  // MongoDB-তে থাকা booking-এর _id (পরবর্তী PATCH/DELETE-এ কাজে লাগবে)
  remoteId?: string;
};

// GET /api/bookings response-এর একটি item
type ApiBooking = {
  _id: string;
  serviceName: string;
  day: string;
  time: string;
  price: number | null;
  status?: string;
  payment?: string;
};

const initialBookings: Booking[] = [
  {
    id: "FM-1001",
    service: "Laptop Repair",
    technician: "Not Assigned",
    date: "November 28, 2026",
    amount: "৳1,500",
    status: "Requested",
    payment: "Unpaid",
  },
  {
    id: "FM-1002",
    service: "AC Servicing",
    technician: "Rahim Ahmed",
    date: "November 22, 2026",
    amount: "৳2,000",
    status: "In Progress",
    payment: "Unpaid",
  },
  {
    id: "FM-1003",
    service: "Mobile Repair",
    technician: "Karim Hasan",
    date: "November 18, 2026",
    amount: "৳800",
    status: "Completed",
    payment: "Unpaid",
  },
];

// API item → UI booking shape
function toBooking(item: ApiBooking): Booking {
  return {
    id: `BK-${item._id.slice(-6).toUpperCase()}`,
    remoteId: item._id,
    service: item.serviceName,
    technician: "Not Assigned",
    date: `${item.day} · ${item.time}`,
    amount: item.price != null ? formatTaka(item.price) : "TBD",
    status: item.status || "Requested",
    payment: item.payment || "Unpaid",
  };
}

const statusStyles: Record<string, string> = {
  Requested: "bg-blue-500/10 text-blue-400",
  Accepted: "bg-indigo-500/10 text-indigo-400",
  "In Progress": "bg-amber-500/10 text-amber-400",
  Completed: "bg-green-500/10 text-green-400",
  Cancelled: "bg-red-500/10 text-red-400",
};

type LoadState = "loading" | "ready" | "error";

export default function CustomerBookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);

  // MongoDB-তে সংরক্ষিত bookings আনে; ব্যর্থ হলে sample data থাকবে
  useEffect(() => {
    let cancelled = false;

    apiGet<{ success: boolean; items: ApiBooking[] }>("/api/bookings")
      .then((data) => {
        if (cancelled) return;

        const remote = data.items.map(toBooking);
        setBookings([...remote, ...initialBookings]);
        setLoadState("ready");
      })
      .catch((error: unknown) => {
        if (cancelled) return;

        console.error("Bookings load error:", error);
        setLoadError(
          getApiErrorMessage(error, "Could not reach the server.")
        );
        setLoadState("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleCancel = () => {
    if (!selectedBooking) return;

    setBookings((previousBookings) =>
      previousBookings.map((booking) =>
        booking.id === selectedBooking
          ? { ...booking, status: "Cancelled" }
          : booking
      )
    );

    setSelectedBooking(null);
  };

  const handlePayment = (bookingId: string) => {
    alert(
      `Payment for ${bookingId} will be available after Stripe integration.`
    );
  };

  const testConnection = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/test");
    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error("Connection failed:", error);
  }
};

testConnection();

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-indigo-400">
          Customer Dashboard
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white">
          My Bookings
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          View and manage all your repair requests.
        </p>
      </div>

      {loadState === "loading" && (
        <p
          role="status"
          className="rounded-xl border border-[#293449] bg-[#151D2E] px-4 py-3 text-sm text-slate-400"
        >
          Loading your bookings from the server…
        </p>
      )}

      {loadState === "error" && (
        <p
          role="alert"
          className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-400"
        >
          {loadError} Showing sample bookings instead.
        </p>
      )}

      <div className="grid gap-5">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 md:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs text-indigo-400">{booking.id}</p>

                <h2 className="mt-2 text-xl font-semibold text-white">
                  {booking.service}
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Technician: {booking.technician}
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Preferred Date: {booking.date}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  statusStyles[booking.status] ||
                  "bg-slate-500/10 text-slate-400"
                }`}
              >
                {booking.status}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#293449] pt-5">
              <div>
                <p className="text-xs text-slate-500">Final Amount</p>

                <p className="mt-1 font-semibold text-white">
                  {booking.amount}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Payment: {booking.payment}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {booking.status === "Requested" && (
                  <button
                    type="button"
                    onClick={() => setSelectedBooking(booking.id)}
                    className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                  >
                    Cancel
                  </button>
                )}

                {booking.status === "Completed" &&
                  booking.payment === "Unpaid" && (
                    <button
                      type="button"
                      onClick={() => handlePayment(booking.id)}
                      className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
                    >
                      Pay Now
                    </button>
                  )}
              </div>
            </div>
          </div>
        ))}

        {bookings.length === 0 && (
          <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-10 text-center">
            <h2 className="text-lg font-semibold text-white">
              No bookings found
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Your repair requests will appear here.
            </p>
          </div>
        )}
      </div>

      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#293449] bg-[#151D2E] p-6">
            <h2 className="text-xl font-bold text-white">
              Cancel Booking?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Are you sure you want to cancel booking {selectedBooking}?
              This action will change its status to Cancelled.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="rounded-lg border border-[#293449] px-4 py-2 text-sm text-slate-300 hover:bg-[#293449]"
              >
                Keep Booking
              </button>

              <button
                type="button"
                onClick={handleCancel}
                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
