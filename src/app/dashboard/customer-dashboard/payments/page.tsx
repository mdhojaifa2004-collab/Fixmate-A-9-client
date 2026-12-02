"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { authFetch } from "@/lib/auth-fetch";
import { toast } from "sonner";

type Booking = {
  _id: string;
  serviceTitle: string;
  technicianName?: string;
  finalAmount: number;
  status: string;
  paymentStatus: string;
};

type Payment = {
  _id: string;
  serviceTitle: string;
  technicianName?: string;
  amount: number;
  currency: string;
  transactionId: string;
  paymentStatus: string;
  paidAt: string;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  items?: T[];
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Display all amounts in USD
const formatUSD = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

export default function CustomerPaymentsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Load customer bookings and payment history
  const loadPaymentData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [bookingResponse, paymentResponse] = await Promise.all([
        authFetch(`${API_URL}/api/bookings/my`, {
          credentials: "include",
          cache: "no-store",
        }),
        authFetch(`${API_URL}/api/payments/my`, {
          credentials: "include",
          cache: "no-store",
        }),
      ]);

      const bookingData: ApiResponse<Booking> =
        await bookingResponse.json();

      const paymentData: ApiResponse<Payment> =
        await paymentResponse.json();

      if (!bookingResponse.ok || !bookingData.success) {
        throw new Error(
          bookingData.message || "Unable to load your bookings."
        );
      }

      if (!paymentResponse.ok || !paymentData.success) {
        throw new Error(
          paymentData.message || "Unable to load payment history."
        );
      }

      setBookings(bookingData.items || []);
      setPayments(paymentData.items || []);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while loading payments.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPaymentData();
  }, [loadPaymentData]);

  // Only completed and unpaid bookings are eligible for payment
  const unpaidBookings = useMemo(
    () =>
      bookings.filter(
        (booking) =>
          booking.status === "completed" &&
          booking.paymentStatus === "unpaid"
      ),
    [bookings]
  );

  // Calculate total successful payments
  const totalPaid = useMemo(
    () =>
      payments
        .filter(
          (payment) => payment.paymentStatus.toLowerCase() === "paid"
        )
        .reduce((total, payment) => total + payment.amount, 0),
    [payments]
  );

  const latestPayment = payments[0];

  const stats = [
    {
      label: "Total Payments",
      value: formatUSD(totalPaid),
      description: "Total amount paid",
      icon: "$",
    },
    {
      label: "Total Transactions",
      value: payments.length.toString().padStart(2, "0"),
      description: "Payment records",
      icon: "↗",
    },
    {
      label: "Latest Payment",
      value: latestPayment
        ? formatUSD(latestPayment.amount)
        : "$0.00",
      description: latestPayment
        ? new Date(latestPayment.paidAt).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })
        : "No payment yet",
      icon: "✓",
    },
  ];

  // Create Stripe Checkout Session
  const handlePayment = async (bookingId: string) => {
    try {
      setPayingId(bookingId);
      setError("");

      const response = await authFetch(
        `${API_URL}/api/payments/create-checkout-session`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ bookingId }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success || !data.url) {
        throw new Error(
          data.message || "Unable to create Stripe Checkout Session."
        );
      }

      // Redirect to Stripe Hosted Checkout
      window.location.assign(data.url);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to start payment.";

      setError(message);
      toast.error(message);
      setPayingId(null);
    }
  };

  // IMPORTANT: Keep the JSX return inside CustomerPaymentsPage
  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <p className="text-sm font-medium text-indigo-400">
          Customer Dashboard
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white">
          Payments
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Pay for completed repair services and manage your transactions.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Pay for Completed Bookings */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Pay for Your Services
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Payment is available only after your technician completes the job.
          </p>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-8 text-center text-slate-400">
            Loading payment options...
          </div>
        ) : unpaidBookings.length > 0 ? (
          <div className="grid gap-4">
            {unpaidBookings.map((booking) => (
              <div
                key={booking._id}
                className="flex flex-col gap-5 rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-white">
                      {booking.serviceTitle}
                    </h3>

                    <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
                      Unpaid
                    </span>
                  </div>

                  <p className="text-sm text-slate-400">
                    Technician: {booking.technicianName || "Not available"}
                  </p>

                  <p className="text-2xl font-bold text-white">
                    {formatUSD(booking.finalAmount)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handlePayment(booking._id)}
                  disabled={payingId !== null}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {payingId === booking._id ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Redirecting to Stripe...
                    </>
                  ) : (
                    <>
                      <span>Pay Now</span>
                      <span>→</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 text-2xl text-green-400">
              ✓
            </div>

            <h3 className="mt-4 font-semibold text-white">
              No Pending Payments
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              When your technician completes a repair, you can pay for it here.
            </p>
          </div>
        )}
      </section>

      {/* Payment Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{stat.label}</p>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-lg font-bold text-indigo-400">
                {stat.icon}
              </div>
            </div>

            <h2 className="mt-4 text-2xl font-bold text-white">
              {stat.value}
            </h2>

            <p className="mt-2 text-xs text-slate-500">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Transaction History */}
      <div className="overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E]">
        <div className="border-b border-[#293449] p-5">
          <h2 className="text-lg font-semibold text-white">
            Transaction History
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Your verified Stripe payment records.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-[#0F1728] text-xs uppercase text-slate-400">
              <tr>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Technician</th>
                <th className="px-5 py-4">Transaction ID</th>
                <th className="px-5 py-4">Payment Date</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-slate-400"
                  >
                    Loading transaction history...
                  </td>
                </tr>
              ) : payments.length > 0 ? (
                payments.map((payment) => (
                  <tr
                    key={payment._id}
                    className="border-t border-[#293449] text-sm transition hover:bg-[#1B263B]"
                  >
                    <td className="px-5 py-4 font-medium text-white">
                      {payment.serviceTitle}
                    </td>

                    <td className="px-5 py-4 text-slate-400">
                      {payment.technicianName || "N/A"}
                    </td>

                    <td className="px-5 py-4 text-indigo-400">
                      {payment.transactionId}
                    </td>

                    <td className="px-5 py-4 text-slate-400">
                      {new Date(payment.paidAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>

                    <td className="px-5 py-4 font-medium text-white">
                      {formatUSD(payment.amount)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                        {payment.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    No payment history found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-center text-xs text-slate-500">
        Secure checkout powered by Stripe. Test mode payments only.
      </p>
    </div>
  );
}
