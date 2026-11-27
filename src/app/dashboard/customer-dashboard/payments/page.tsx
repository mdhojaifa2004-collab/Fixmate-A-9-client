
"use client";

import { useMemo } from "react";

const payments = [
  {
    id: "PAY-1001",
    service: "AC Servicing",
    technician: "Rahim Ahmed",
    amount: 2000,
    transaction: "TXN-FM-001",
    date: "November 22, 2026",
    status: "Paid",
  },
  {
    id: "PAY-1002",
    service: "Laptop Repair",
    technician: "Karim Hasan",
    amount: 1500,
    transaction: "TXN-FM-002",
    date: "November 19, 2026",
    status: "Paid",
  },
];

export default function CustomerPaymentsPage() {
  const totalPaid = useMemo(
    () =>
      payments
        .filter((payment) => payment.status === "Paid")
        .reduce((total, payment) => total + payment.amount, 0),
    []
  );

  const latestPayment = payments[0];

  const stats = [
    {
      label: "Total Payments",
      value: `$ ${totalPaid.toLocaleString("en-IN")}`,
      description: "Total amount paid",
      icon: "$ ",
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
        ? `$ ${latestPayment.amount.toLocaleString("en-IN")}`
        : "$0",
      description: latestPayment?.date ?? "No payment yet",
      icon: "✓",
    },
  ];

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
          View your previous repair service payments.
        </p>
      </div>

      {/* Payment Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                {stat.label}
              </p>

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
                      $ {payment.amount.toLocaleString("en-IN")}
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
