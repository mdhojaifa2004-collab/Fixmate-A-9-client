
"use client";

import { useState } from "react";
import {
  Wallet,
  Clock,
  CheckCircle2,
  TrendingUp,
  Download,
  ArrowUpRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const monthlyEarnings = [
  { month: "Jun", amount: 8500 },
  { month: "Jul", amount: 12000 },
  { month: "Aug", amount: 10500 },
  { month: "Sep", amount: 16000 },
  { month: "Oct", amount: 14000 },
  { month: "Nov", amount: 18500 },
];

const initialTransactions = [
  {
    id: "TXN-1024",
    service: "AC Servicing",
    customer: "Rahim Ahmed",
    date: "Nov 20, 2026",
    amount: 2500,
    status: "Completed",
  },
  {
    id: "TXN-1023",
    service: "Laptop Repair",
    customer: "Karim Hasan",
    date: "Nov 18, 2026",
    amount: 1800,
    status: "Pending",
  },
  {
    id: "TXN-1022",
    service: "Refrigerator Repair",
    customer: "Nusrat Jahan",
    date: "Nov 15, 2026",
    amount: 3200,
    status: "Completed",
  },
  {
    id: "TXN-1021",
    service: "AC Installation",
    customer: "Sabbir Hossain",
    date: "Nov 12, 2026",
    amount: 4000,
    status: "Completed",
  },
];

export default function TechnicianEarningsPage() {
  const [filter, setFilter] = useState("All");

  const transactions = initialTransactions.filter((item) => {
    if (filter === "All") return true;
    return item.status === filter;
  });

  const totalEarnings = 18500;
  const pendingPayments = 1800;
  const completedPayments = 16700;

  const stats = [
    {
      title: "Total Earnings",
      amount: totalEarnings,
      icon: Wallet,
      color: "#6366F1",
      description: "Your total earnings",
    },
    {
      title: "Pending Payments",
      amount: pendingPayments,
      icon: Clock,
      color: "#F59E0B",
      description: "Waiting for payment",
    },
    {
      title: "Completed Payments",
      amount: completedPayments,
      icon: CheckCircle2,
      color: "#22C55E",
      description: "Successfully received",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FAFC]">
            Earnings Overview
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Track your income and payment transactions.
          </p>
        </div>

        <button
          onClick={() => alert("Backend integration is required for downloading reports.")}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#293449] bg-[#151D2E] px-4 py-3 text-sm font-medium text-[#F8FAFC] transition hover:border-[#6366F1]"
        >
          <Download size={17} />
          Download Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5"
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon size={23} style={{ color: stat.color }} />
                </div>

                <TrendingUp size={19} className="text-[#22C55E]" />
              </div>

              <p className="mt-5 text-sm text-[#94A3B8]">
                {stat.title}
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#F8FAFC]">
                ৳{stat.amount.toLocaleString("en-BD")}
              </h2>

              <p className="mt-2 text-xs text-[#64748B]">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Monthly Earnings Chart */}
      <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:p-6">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">
              Monthly Earnings
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Your income performance over the last 6 months.
            </p>
          </div>

          <span className="w-fit rounded-lg bg-[#6366F1]/15 px-3 py-2 text-sm text-[#A5B4FC]">
            Last 6 Months
          </span>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyEarnings}>
              <defs>
                <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#293449"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="#64748B"
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                stroke="#64748B"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `৳${value / 1000}k`}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#090F1D",
                  border: "1px solid #293449",
                  borderRadius: "12px",
                  color: "#F8FAFC",
                }}
                formatter={(value) => [`৳${Number(value).toLocaleString("en-BD")}`, "Earnings"]}
              />

              <Area
                type="monotone"
                dataKey="amount"
                stroke="#6366F1"
                strokeWidth={3}
                fill="url(#earningsGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transaction History */}
      <div className="overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#293449] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">
              Transaction History
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Your recent payment activities.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Completed", "Pending"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  filter === item
                    ? "bg-[#6366F1] text-white"
                    : "border border-[#293449] text-[#94A3B8] hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-[#293449] text-xs uppercase text-[#64748B]">
                <th className="px-5 py-4 font-medium">Transaction</th>
                <th className="px-5 py-4 font-medium">Service</th>
                <th className="px-5 py-4 font-medium">Customer</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Amount</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-[#293449] last:border-0 hover:bg-[#1B263A]"
                >
                  <td className="px-5 py-4 text-sm font-medium text-[#A5B4FC]">
                    {item.id}
                  </td>

                  <td className="px-5 py-4 text-sm text-[#F8FAFC]">
                    {item.service}
                  </td>

                  <td className="px-5 py-4 text-sm text-[#94A3B8]">
                    {item.customer}
                  </td>

                  <td className="px-5 py-4 text-sm text-[#94A3B8]">
                    {item.date}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-[#F8FAFC]">
                    ৳{item.amount.toLocaleString("en-BD")}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                        item.status === "Completed"
                          ? "bg-[#22C55E]/15 text-[#22C55E]"
                          : "bg-[#F59E0B]/15 text-[#F59E0B]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

              {transactions.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-[#94A3B8]"
                  >
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-[#293449] px-5 py-4">
          <p className="text-xs text-[#64748B]">
            Showing {transactions.length} transactions
          </p>

          <button
            onClick={() => setFilter("All")}
            className="flex items-center gap-1 text-xs font-medium text-[#A5B4FC] hover:text-white"
          >
            View all <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
