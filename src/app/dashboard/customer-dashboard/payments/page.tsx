
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Booking = {
  _id: string;
  serviceTitle: string;
  technicianName?: string;
  finalAmount: number;
  status: string;
  paymentStatus: string;
};

type Payment = {
  id: string;
  service: string;
  technician: string;
  amount: number;
  transaction: string;
  date: string;
  status: string;
};

export default function CustomerPaymentsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // Load completed unpaid bookings and payment history
  useEffect(() => {
    async function loadPayments() {
      try {
        const [bookingResponse, paymentResponse] = await Promise.all([
          fetch(`${apiUrl}/api/bookings/my`, {
            credentials: "include",
            cache: "no-store",
          }),
          fetch(`${apiUrl}/api/payments/my`, {
            credentials: "include",
            cache: "no-store",
          }),
        ]);

        const bookingData = await bookingResponse.json();
        const paymentData = await paymentResponse.json();

        if (!bookingResponse.ok || !bookingData.success) {
          throw new Error(bookingData.message || "Could not load bookings.");
        }

        if (!paymentResponse.ok || !paymentData.success) {
          throw new Error(paymentData.message || "Could not load payments.");
        }

        setBookings(bookingData.items || []);

        setPayments(
          (paymentData.items || []).map((item: any) => ({
            id: item._id || item.id,
            service: item.serviceTitle,
            technician: item.technicianName || "N/A",
            amount: item.amount,
            transaction: item.transactionId || item._id,
            date: item.createdAt
              ? new Date(item.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "N/A",
            status: item.status || "Paid",
          }))
        );
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    loadPayments();
  }, [apiUrl]);

  // Only completed and unpaid bookings can be paid
  const unpaidBookings = bookings.filter(
    (booking) =>
      booking.status === "completed" &&
      booking.paymentStatus === "unpaid"
  );

  const totalPaid = useMemo(
    () =>
      payments
        .filter((payment) => payment.status.toLowerCase() === "paid")
        .reduce((total, payment) => total + payment.amount, 0),
    [payments]
  );

  const latestPayment = payments[0];

  const stats = [
    {
      label: "Total Payments",
      value: `৳ ${totalPaid.toLocaleString("en-IN")}`,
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
        ? `৳ ${latestPayment.amount.toLocaleString("en-IN")}`
        : "৳ 0",
      description: latestPayment?.date ?? "No payment yet",
      icon: "✓",
    },
  ];

  // Create Stripe Checkout Session
  async function handlePayment(bookingId: string) {
    try {
      setPayingId(bookingId);
      setError("");

      const response = await fetch(`${apiUrl}/api/payments/create-checkout-session`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bookingId }),
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.url) {
        throw new Error(data.message || "Unable to start payment.");
      }

      // Redirect customer to Stripe Checkout
      window.location.href = data.url;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Payment could not be started."
      );
      setPayingId(null);
    }
  }

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <p className="text-sm font-medium text-indigo-400">
          Customer Dashboard
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white">
          Payment History
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Pay for completed services and view your payment history.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Pending Payments */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Pending Payments
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Pay for your completed repair services.
          </p>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-6 text-slate-400">
            Loading bookings...
          </div>
        ) : unpaidBookings.length > 0 ? (
          <div className="grid gap-4">
            {unpaidBookings.map((booking) => (
              <div
                key={booking._id}
                className="flex flex-col gap-4 rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-semibold text-white">
                    {booking.serviceTitle}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Technician: {booking.technicianName || "N/A"}
                  </p>
                  <p className="mt-2 text-lg font-bold text-white">
                    ৳ {booking.finalAmount.toLocaleString("en-IN")}
                  </p>
                  <span className="mt-2 inline-block rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
                    Unpaid
                  </span>
                </div>

                <button
                  onClick={() => handlePayment(booking._id)}
                  disabled={payingId !== null}
                  className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {payingId === booking._id
                    ? "Redirecting..."
                    : "Pay Now"}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-6 text-center text-sm text-slate-400">
            No pending payments. Completed unpaid bookings will appear here.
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

      {/* Payment History */}
      <div className="overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E]">
        <div className="border-b border-[#293449] p-5">
          <h2 className="text-lg font-semibold text-white">
            Transaction History
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            A record of your completed payments.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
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
              {payments.length > 0 ? (
                payments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="border-t border-[#293449] text-sm transition hover:bg-[#1B263B]"
                  >
                    <td className="px-5 py-4 font-medium text-white">
                      {payment.service}
                    </td>
                    <td className="px-5 py-4 text-slate-400">
                      {payment.technician}
                    </td>
                    <td className="px-5 py-4 text-indigo-400">
                      {payment.transaction}
                    </td>
                    <td className="px-5 py-4 text-slate-400">
                      {payment.date}
                    </td>
                    <td className="px-5 py-4 font-medium text-white">
                      ৳ {payment.amount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                        {payment.status}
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
    </div>
  );
}
