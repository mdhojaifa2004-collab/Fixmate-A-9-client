
"use client";

import { useState } from "react";
import { CreditCard, Loader2, ShieldCheck } from "lucide-react";

const PRESET_AMOUNTS = [10, 25, 50, 100, 200, 500];

export default function CheckoutCard() {
  const [amount, setAmount] = useState("50");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedAmount = Number(amount);

  const handlePayment = async () => {
    setError("");

    if (!Number.isFinite(selectedAmount) || selectedAmount < 1) {
      setError("Please enter a valid amount (minimum $1).");
      return;
    }

    if (selectedAmount > 10000) {
      setError("Maximum payment amount is $10,000.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/payments/create-custom-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            amount: selectedAmount,
            currency: "usd",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.url) {
        throw new Error(data.message || "Unable to create Stripe checkout.");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-950">
          <CreditCard size={24} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Checkout
          </h2>
          <p className="text-sm text-gray-500">
            Select your payment amount
          </p>
        </div>
      </div>

      <div className="mb-5">
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Select Amount (USD)
        </p>

        <div className="grid grid-cols-3 gap-3">
          {PRESET_AMOUNTS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setAmount(String(value))}
              className={`rounded-xl border px-4 py-3 font-semibold transition ${
                amount === String(value)
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-gray-200 text-gray-700 hover:border-blue-500 dark:border-gray-700 dark:text-gray-200"
              }`}
            >
              ${value}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <label
          htmlFor="custom-amount"
          className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Custom Amount
        </label>

        <div className="flex items-center rounded-xl border border-gray-300 px-4 dark:border-gray-700">
          <span className="font-semibold text-gray-500">$</span>

          <input
            id="custom-amount"
            type="number"
            min="1"
            max="10000"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full bg-transparent px-3 py-3 text-gray-900 outline-none dark:text-white"
          />
          <span className="text-sm text-gray-400">USD</span>
        </div>
      </div>

      <div className="mb-5 rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
        <p className="text-sm text-gray-500">Total Amount</p>
        <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
          ${Number.isFinite(selectedAmount) ? selectedAmount.toFixed(2) : "0.00"}
        </p>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handlePayment}
        disabled={loading || !Number.isFinite(selectedAmount) || selectedAmount < 1}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Redirecting...
          </>
        ) : (
          <>
            <CreditCard size={20} />
            Pay with Stripe
          </>
        )}
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
        <ShieldCheck size={16} />
        Secure payment powered by Stripe
      </div>
    </div>
  );
}
