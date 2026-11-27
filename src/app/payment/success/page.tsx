"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type VerifyState = "loading" | "success" | "error";

type VerifyResponse = {
  success?: boolean;
  message?: string;
};

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [state, setState] = useState<VerifyState>("loading");
  const [message, setMessage] = useState("Verifying your payment...");

  useEffect(() => {
    let cancelled = false;

    async function verifyPayment() {
      if (!sessionId) {
        setState("error");
        setMessage("Payment session ID was not found.");
        return;
      }

      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

        const response = await fetch(
          `${apiUrl}/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }
        );

        const data: VerifyResponse = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Payment verification failed.");
        }

        if (!cancelled) {
          setState("success");
          setMessage(data.message || "Your payment has been verified.");
        }
      } catch (error) {
        if (!cancelled) {
          setState("error");
          setMessage(
            error instanceof Error
              ? error.message
              : "Unable to verify your payment."
          );
        }
      }
    }

    verifyPayment();

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#0b0506] px-4 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-[#293449] bg-[#151D2E] p-8 text-center shadow-2xl sm:p-10">
        {state === "loading" && (
          <>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-indigo-500/10">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-400/20 border-t-indigo-400" />
            </div>

            <h1 className="mt-6 text-2xl font-bold text-white">
              Verifying Payment
            </h1>

            <p className="mt-3 text-sm text-slate-400">{message}</p>
          </>
        )}

        {state === "success" && (
          <>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 text-4xl text-green-400">
              ✓
            </div>

            <h1 className="mt-6 text-3xl font-bold text-white">
              Payment Successful!
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Thank you! Your payment has been successfully verified.
            </p>

            <p className="mt-3 text-sm text-green-400">{message}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard/customer-dashboard/bookings"
                className="flex-1 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                View My Bookings
              </Link>

              <Link
                href="/dashboard/customer-dashboard/payments"
                className="flex-1 rounded-xl border border-[#293449] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-[#293449]"
              >
                Payment History
              </Link>
            </div>
          </>
        )}

        {state === "error" && (
          <>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 text-4xl text-red-400">
              !
            </div>

            <h1 className="mt-6 text-2xl font-bold text-white">
              Payment Verification Failed
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              {message}
            </p>

            <Link
              href="/dashboard/customer-dashboard/bookings"
              className="mt-8 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Return to Bookings
            </Link>
          </>
        )}
      </section>
    </main>
  );
}