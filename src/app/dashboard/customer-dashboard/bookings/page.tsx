
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { apiGet, apiPatch, getApiErrorMessage } from "@/lib/api";
import { formatUsd } from "@/lib/utils";

type Booking = {
  id: string;
  service: string;
  technician: string;
  date: string;
  amount: string;
  status: string;
  payment: string;
  remoteId?: string;
};

type ApiBooking = {
  _id: string;
  serviceName: string;
  day?: string;
  time?: string;
  price: number | null;
  status?: string;
  payment?: string;
  technicianName?: string | null;
};

type LoadState = "loading" | "ready" | "error";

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
  return {
    id: `BK-${item._id.slice(-6).toUpperCase()}`,
    remoteId: item._id,
    service: item.serviceName,
    technician: item.technicianName || "Not Assigned",
    date: item.day
      ? `${item.day}${item.time ? ` · ${item.time}` : ""}`
      : "Date not set",
    amount: item.price != null ? formatUsd(item.price) : "USD",
    status: formatStatus(item.status),
    payment: item.payment
      ? item.payment.charAt(0).toUpperCase() + item.payment.slice(1)
      : "Unpaid",
  };
}

const statusStyles: Record<string, string> = {
  Requested: "bg-blue-500/10 text-blue-400",
  Accepted: "bg-indigo-500/10 text-indigo-400",
  "In Progress": "bg-amber-500/10 text-amber-400",
  Completed: "bg-green-500/10 text-green-400",
  Cancelled: "bg-red-500/10 text-red-400",
};

export default function CustomerBookingsPage() {
  const router = useRouter();

  // Better Auth session
  const { data: session, isPending } = authClient.useSession();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const [cancelError, setCancelError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);

  // Login না থাকলে Sign In page-এ পাঠাবে
  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      const callbackURL = "/dashboard/customer-dashboard/bookings";

      router.replace(
        `/sign-in?callbackURL=${encodeURIComponent(callbackURL)}`
      );
      return;
    }

    if (session.user.role !== "customer") {
      router.replace(
        session.user.role === "technician"
          ? "/dashboard/technician-dashboard"
          : session.user.role === "admin"
            ? "/dashboard/admin-dashboard"
            : "/dashboard/customer-dashboard"
      );
    }
  }, [session, isPending, router]);

  // Session যাচাই হওয়ার পরই Booking API call হবে
  useEffect(() => {
    if (isPending || session?.user?.role !== "customer") return;

    let cancelled = false;

    const loadBookings = async () => {
      try {
        setLoadState("loading");
        setLoadError(null);

        const data = await apiGet<{
          success: boolean;
          items: ApiBooking[];
        }>("/api/bookings/my");

        if (cancelled) return;

        setBookings((data.items || []).map(toBooking));
        setLoadState("ready");
      } catch (error: unknown) {
        if (cancelled) return;

        const status =
          typeof error === "object" && error !== null && "status" in error
            ? (error as { status?: number }).status
            : undefined;

        // Expired session: send the user to sign in instead of showing 401.
        if (status === 401) {
          const callbackURL = "/dashboard/customer-dashboard/bookings";

          router.replace(
            `/sign-in?callbackURL=${encodeURIComponent(callbackURL)}`
          );
          return;
        }

        setLoadError(
          status === 403
            ? "Only customer accounts can view bookings."
            : getApiErrorMessage(error, "Could not load your bookings.")
        );

        setLoadState("error");
      }
    };

    loadBookings();

    return () => {
      cancelled = true;
    };
  }, [session, isPending, router]);

  // Cancel confirmation
  const handleCancel = async () => {
    if (!selectedBooking || cancelling) return;

    const booking = bookings.find((item) => item.id === selectedBooking);

    if (!booking?.remoteId) {
      setCancelError("Booking ID is missing. Please reload the page.");
      return;
    }

    try {
      setCancelling(true);
      setCancelError(null);

      await apiPatch(`/api/bookings/${encodeURIComponent(booking.remoteId)}/cancel`, {});

      setBookings((previousBookings) =>
        previousBookings.map((item) =>
          item.id === selectedBooking
            ? { ...item, status: "Cancelled" }
            : item
        )
      );

      setSelectedBooking(null);
    } catch (error) {
      setCancelError(
        getApiErrorMessage(error, "Could not cancel this booking.")
      );
    } finally {
      setCancelling(false);
    }
  };

  const handlePayment = (remoteId: string) => {
    router.push(
      `/dashboard/customer-dashboard/payments?bookingId=${encodeURIComponent(remoteId)}`
    );
  };

  // Session যাচাই চলাকালে Loading দেখাবে
  if (isPending) {
    return (
      <div className="rounded-xl border border-[#293449] bg-[#151D2E] p-6 text-sm text-slate-400">
        Checking your login session...
      </div>
    );
  }

  // Logout অথবা wrong role অবস্থায় Redirect হওয়ার আগ পর্যন্ত
  if (!session?.user || session.user.role !== "customer") {
    return (
      <div className="rounded-xl border border-[#293449] bg-[#151D2E] p-6 text-sm text-slate-400">
        Redirecting to sign in...
      </div>
    );
  }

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
          Loading your bookings...
        </p>
      )}

      {loadState === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3"
        >
          <p className="text-sm text-amber-400">
            {loadError}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-3 rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-black"
          >
            Try Again
          </button>
        </div>
      )}

      {loadState === "ready" && (
        <div className="grid gap-5">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-indigo-400">
                    {booking.id}
                  </p>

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
                  <p className="text-xs text-slate-500">
                    Final Amount
                  </p>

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
                      onClick={() => {
                        setCancelError(null);
                        setSelectedBooking(booking.id);
                      }}
                      className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                    >
                      Cancel
                    </button>
                  )}

                  {booking.status === "Completed" &&
                    booking.payment === "Unpaid" && (
                      <button
                        type="button"
                        onClick={() => handlePayment(booking.remoteId ?? booking.id)}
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
      )}

      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#293449] bg-[#151D2E] p-6">
            <h2 className="text-xl font-bold text-white">
              Cancel Booking?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Are you sure you want to cancel booking {selectedBooking}?
            </p>

            {cancelError && (
              <p
                role="alert"
                className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400"
              >
                {cancelError}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                disabled={cancelling}
                className="rounded-lg border border-[#293449] px-4 py-2 text-sm text-slate-300 hover:bg-[#293449] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Keep Booking
              </button>

              <button
                type="button"
                onClick={handleCancel}
                disabled={cancelling}
                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {cancelling ? "Cancelling..." : "Yes, Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
