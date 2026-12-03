"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Car, Home, MapPin, Sparkles } from "lucide-react";
import { authFetch } from "@/lib/auth-fetch";
import { toast } from "sonner";

// Gari koto somoy e destination e pouchabe (millisecond)
const DRIVE_DURATION = 1500;

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type VerificationState = "idle" | "verifying" | "verified" | "error";

export default function PaymentSuccessPage() {
  // 0 = start, 1 = destination
  const [progress, setProgress] = useState(0);
  const arrived = progress >= 1;

  const [verification, setVerification] =
    useState<VerificationState>("idle");
  const [verificationError, setVerificationError] = useState("");

  // Verify the Stripe session and save the payment only after Stripe confirms it.
  useEffect(() => {
    let cancelled = false;

    const verifyPayment = async () => {
      const sessionId = new URLSearchParams(
        window.location.search
      ).get("session_id");

      if (!sessionId) {
        setVerification("error");
        setVerificationError(
          "No Stripe checkout session was provided. If you were charged, contact support."
        );
        return;
      }

      setVerification("verifying");

      try {
        const response = await authFetch(
          `${API_URL}/api/payments/verify`,
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ sessionId }),
          }
        );

        const data = await response.json().catch(() => ({}));

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Payment verification failed."
          );
        }

        if (!cancelled) {
          setVerification("verified");
          toast.success("Payment verified successfully!");
        }
      } catch (error) {
        if (cancelled) return;

        const message =
          error instanceof Error
            ? error.message
            : "Payment verification failed.";

        setVerification("error");
        setVerificationError(message);

        toast.error(message);
      }
    };

    verifyPayment();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let frameId = 0;
    let startTime: number | null = null;

    const drive = (time: number) => {
      if (startTime === null) startTime = time;

      const next = Math.min((time - startTime) / DRIVE_DURATION, 1);
      setProgress(next);

      if (next < 1) {
        frameId = requestAnimationFrame(drive);
      }
    };

    frameId = requestAnimationFrame(drive);

    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[#080b16] px-4 py-12">
      <section className="w-full max-w-2xl overflow-hidden rounded-3xl border border-emerald-400/20 bg-[#121a2b] shadow-2xl">
        <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-400" />

        <div className="p-7 text-center sm:p-12">
          {/* Success Animation */}
          <div className="success-pop mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 shadow-[0_0_50px_rgba(52,211,153,0.2)]">
            <CheckCircle2
              size={65}
              className="text-emerald-400"
              strokeWidth={2}
            />
          </div>

          <div className="mt-7 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
            <Sparkles size={16} />
            {verification === "verified"
              ? "Payment Confirmed"
              : "Payment Verification"}
            <Sparkles size={16} />
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            {verification === "verified"
              ? "Payment Successful!"
              : verification === "error"
                ? "Payment Not Confirmed"
                : "Confirming Your Payment..."}
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400">
            {verification === "verified"
              ? "Congratulations! Your payment has been completed successfully. Thank you for choosing FixMate."
              : verification === "error"
                ? "We could not confirm this payment. No success has been recorded for this booking."
                : "Please wait while we confirm your payment with Stripe."}
          </p>

          {verification === "verifying" && (
            <p
              role="status"
              className="mx-auto mt-4 max-w-md rounded-xl border border-indigo-400/20 bg-indigo-400/10 px-4 py-3 text-sm text-indigo-300"
            >
              Verifying your payment...
            </p>
          )}

          {verification === "verified" && (
            <p
              role="status"
              className="mx-auto mt-4 max-w-md rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300"
            >
              Payment verified and saved to your history.
            </p>
          )}

          {verification === "error" && (
            <p
              role="alert"
              className="mx-auto mt-4 max-w-md rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300"
            >
              {verificationError}
            </p>
          )}

          {/* Car Journey */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#0b1220] p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <h2 className="font-semibold text-white">Your Journey</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your destination is waiting!
                </p>
              </div>

              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                {arrived ? "Arrived" : "On the way"}
              </span>
            </div>

            {/* Road Area */}
            <div className="relative mt-8 h-28 overflow-hidden">
              {/* Road */}
              <div className="absolute bottom-5 left-0 right-0 h-3 rounded-full bg-slate-700" />

              {/* Road Lines */}
              <div className="absolute bottom-[25px] left-0 right-0 flex justify-around">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className="h-0.5 w-5 rounded-full bg-slate-400" />
                ))}
              </div>

              {/* Start */}
              <div className="absolute bottom-0 left-0 z-20 flex flex-col items-center">
                <MapPin size={20} className="text-slate-400" />
                <span className="text-[10px] text-slate-500">START</span>
              </div>

              {/* Destination */}
              <div className="absolute bottom-0 right-0 z-20 flex flex-col items-center">
                <Home size={20} className="text-emerald-400" />
                <span className="text-[10px] text-emerald-400">
                  DESTINATION
                </span>
              </div>

              {/* Moving Car: 42px holo garir width */}
              <div
                className="absolute bottom-8 z-10"
                style={{ left: `calc((100% - 42px) * ${progress})` }}
              >
                <Car
                  size={42}
                  className="text-emerald-400 drop-shadow-[0_0_12px_rgba(52,211,153,0.7)]"
                />
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              {arrived
                ? "You have successfully reached your destination!"
                : "Taking you to your destination..."}
            </p>
          </div>

          {/* Back to Home Button */}
          {arrived && (
            <div className="home-enter mt-8">
              <p className="mb-4 text-sm font-medium text-emerald-400">
                Your journey is complete. Welcome to FixMate!
              </p>

              <Link
                href="/dashboard/customer-dashboard/bookings"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-500 px-6 py-4 font-bold text-[#07130f] shadow-lg transition hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-emerald-500/30"
              >
                <Home size={20} />
                Back to My booking
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          )}
        </div>

        <div className="border-t border-white/5 px-6 py-5 text-center">
          <p className="text-xs text-slate-500">
            Thank you for trusting FixMate ❤️
          </p>
        </div>
      </section>

      <style>{`
        .success-pop {
          animation: successPop 0.8s ease-out both;
        }

        .home-enter {
          animation: homeEnter 0.5s ease-out both;
        }

        @keyframes successPop {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          70% {
            transform: scale(1.15);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes homeEnter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}