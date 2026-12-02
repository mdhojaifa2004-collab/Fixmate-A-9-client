
"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { apiGet, getApiErrorMessage } from "@/lib/api";
import {
  Search,
  Wallet,
  CreditCard,
  Receipt,
  Eye,
  X,
  CheckCircle2,
  Clock,
  ArrowDownToLine,
} from "lucide-react";

type Transaction = {
  id: string;
  customer: string;
  email: string;
  service: string;
  technician: string;
  amount: number;
  method: string;
  date: string;
  status: "Successful" | "Pending" | "Failed";
};

type ApiPayment = {
  _id: string;
  transactionId?: string;
  customerName?: string;
  customerEmail?: string;
  serviceTitle?: string;
  technicianName?: string | null;
  amount?: number;
  paymentStatus?: string;
  paidAt?: string;
};

function toTransaction(payment: ApiPayment): Transaction {
  const paidAt = payment.paidAt ? new Date(payment.paidAt) : null;
  const status = (payment.paymentStatus || "").toLowerCase();

  return {
    id: payment.transactionId || `TXN-${payment._id.slice(-6).toUpperCase()}`,
    customer: payment.customerName || "Customer",
    email: payment.customerEmail || "",
    service: payment.serviceTitle || "Repair service",
    technician: payment.technicianName || "N/A",
    amount: Number(payment.amount) || 0,
    method: "Stripe",
    date:
      paidAt && !Number.isNaN(paidAt.getTime())
        ? paidAt.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "N/A",
    status:
      status === "paid"
        ? "Successful"
        : status === "failed"
          ? "Failed"
          : "Pending",
  };
}

function TransactionBadge({
  status,
}: {
  status: Transaction["status"];
}) {
  const styles = {
    Successful: "bg-green-500/10 text-green-400",
    Pending: "bg-amber-500/10 text-amber-400",
    Failed: "bg-red-500/10 text-red-400",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");

  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load payment transactions from the backend.
  useEffect(() => {
    let cancelled = false;

    const loadTransactions = async () => {
      try {
        const data = await apiGet<{
          success: boolean;
          items?: ApiPayment[];
        }>("/api/admin/payments");

        if (cancelled) return;

        if (!data.success || !Array.isArray(data.items)) {
          throw new Error("Invalid payment transactions API response.");
        }

        setTransactions(data.items.map(toTransaction));
        setError("");
      } catch (err) {
        if (cancelled) return;

        const message = getApiErrorMessage(
          err,
          "Could not load payment transactions."
        );

        setError(message);
        toast.error(message);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadTransactions();

    return () => {
      cancelled = true;
    };
  }, []);

  // Search and filter transactions.
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        transaction.id.toLowerCase().includes(searchText) ||
        transaction.customer.toLowerCase().includes(searchText) ||
        transaction.email.toLowerCase().includes(searchText) ||
        transaction.service.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || transaction.status === statusFilter;

      const matchesMethod =
        methodFilter === "All" || transaction.method === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [transactions, search, statusFilter, methodFilter]);

  const successfulTransactions = transactions.filter(
    (item) => item.status === "Successful"
  );

  const totalRevenue = successfulTransactions.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const pendingAmount = transactions
    .filter((item) => item.status === "Pending")
    .reduce((sum, item) => sum + item.amount, 0);

  const failedCount = transactions.filter(
    (item) => item.status === "Failed"
  ).length;

  const stats = [
    {
      title: "Total Revenue",
      value: `$ ${totalRevenue.toLocaleString("en-IN")}`,
      icon: Wallet,
      color: "bg-indigo-500/10 text-indigo-400",
    },
    {
      title: "Successful Payments",
      value: successfulTransactions.length,
      icon: CheckCircle2,
      color: "bg-green-500/10 text-green-400",
    },
    {
      title: "Pending Amount",
      value: `$ ${pendingAmount.toLocaleString("en-IN")}`,
      icon: Clock,
      color: "bg-amber-500/10 text-amber-400",
    },
    {
      title: "Failed Payments",
      value: failedCount,
      icon: CreditCard,
      color: "bg-red-500/10 text-red-400",
    },
  ];

  // Export filtered transactions as CSV.
  const exportCSV = () => {
    if (filteredTransactions.length === 0) {
      toast.info("There are no transactions to export.");
      return;
    }

    try {
      const headers = [
        "Transaction ID",
        "Customer",
        "Email",
        "Service",
        "Technician",
        "Amount",
        "Payment Method",
        "Date",
        "Status",
      ];

      const rows = filteredTransactions.map((item) => [
        item.id,
        item.customer,
        item.email,
        item.service,
        item.technician,
        item.amount,
        item.method,
        item.date,
        item.status,
      ]);

      const csvContent = [headers, ...rows]
        .map((row) =>
          row
            .map((value) => `"${String(value).replace(/"/g, '""')}"`)
            .join(",")
        )
        .join("\n");

      const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "fixmate-transactions.csv";
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      toast.success("Transactions exported successfully!");
    } catch {
      toast.error("Could not export transactions. Please try again.");
    }
  };

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Transactions</h2>
          <p className="mt-2 text-sm text-slate-400">
            Monitor payments and platform revenue.
          </p>
        </div>

        <button
          type="button"
          onClick={exportCSV}
          disabled={loading || !!error}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowDownToLine size={17} />
          Export CSV
        </button>
      </div>

      {/* Load Error */}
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
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon size={22} />
              </div>

              <p className="text-sm text-slate-400">{stat.title}</p>
              <h3 className="mt-1 text-2xl font-bold">{stat.value}</h3>
            </div>
          );
        })}
      </div>

      {/* Transaction History */}
      <section className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
        <div className="border-b border-[#253044] p-5 sm:p-6">
          <div>
            <h3 className="text-lg font-bold">Payment History</h3>
            <p className="mt-1 text-sm text-slate-400">
              {filteredTransactions.length} transactions found
            </p>
          </div>

          {/* Filters */}
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search transaction or customer..."
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="All">All Payment Status</option>
              <option value="Successful">Successful</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="All">All Payment Methods</option>
              <option value="Stripe">Stripe</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-[#101827] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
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
                    Loading transactions...
                  </td>
                </tr>
              )}

              {!loading &&
                filteredTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="transition hover:bg-[#1c2940]/50"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-indigo-400">
                      {transaction.id}
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold">
                        {transaction.customer}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {transaction.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-300">
                      {transaction.service}
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold">
                      ${transaction.amount.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-400">
                      {transaction.method}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-400">
                      {transaction.date}
                    </td>

                    <td className="px-6 py-4">
                      <TransactionBadge status={transaction.status} />
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedTransaction(transaction)}
                        className="rounded-lg border border-[#293449] p-2 text-slate-400 transition hover:bg-[#293449] hover:text-white"
                        aria-label={`View ${transaction.id}`}
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

              {!loading && !error && filteredTransactions.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-sm text-slate-400"
                  >
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#293449] bg-[#151e30] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Transaction Details</h3>
                <p className="mt-1 text-sm text-indigo-400">
                  {selectedTransaction.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTransaction(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-[#293449] hover:text-white"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 rounded-xl bg-[#101827] p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                <Receipt size={23} />
              </div>

              <p className="mt-4 text-sm text-slate-400">
                Transaction Amount
              </p>

              <h3 className="mt-1 text-3xl font-bold">
                ${selectedTransaction.amount.toLocaleString("en-IN")}
              </h3>

              <div className="mt-3">
                <TransactionBadge status={selectedTransaction.status} />
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-slate-500">Customer</span>
                <span className="text-right font-medium">
                  {selectedTransaction.customer}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-slate-500">Email</span>
                <span className="break-all text-right text-slate-300">
                  {selectedTransaction.email}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-slate-500">Service</span>
                <span className="text-right text-slate-300">
                  {selectedTransaction.service}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-slate-500">Technician</span>
                <span className="text-right text-slate-300">
                  {selectedTransaction.technician}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-slate-500">Payment Method</span>
                <span className="text-slate-300">
                  {selectedTransaction.method}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-slate-500">Payment Date</span>
                <span className="text-slate-300">
                  {selectedTransaction.date}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedTransaction(null)}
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