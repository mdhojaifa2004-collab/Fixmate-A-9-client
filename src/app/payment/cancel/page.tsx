"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  XCircle,
  Car,
  Home,
  MapPin,
  AlertTriangle,
  Construction,
  RotateCcw,
} from "lucide-react";

// Gari jete ar fire ashte total koto somoy nibe (millisecond)
const DRIVE_DURATION = 1600;

// Payment retry korar jonno My Bookings page
const RETRY_LINK = "/dashboard/customer-dashboard/bookings";

export default function PaymentCancelPage() {
  // 0 = shuru, 1 = shesh
  const [progress, setProgress] = useState(0);
  const returned = progress >= 1;
  const goingBack = progress >= 0.5;

  // Prothom ordhek e samne jay (0 → 0.5), porer ordhek e fire ashe (0.5 → 0)
  const position = goingBack ? 1 - progress : progress;

  useEffect(() => {
    toast.info("Payment was cancelled. You can try again anytime.");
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
      <section className="w-full max-w-2xl overflow-hidden rounded-3xl border border-rose-400/20 bg-[#121a2b] shadow-2xl">
        <div className="h-1.5 bg-gradient-to-r from-rose-400 via-red-500 to-orange-400" />

        <div className="p-7 text-center sm:p-12">
          {/* Cancel Animation */}
          <div className="cancel-shake mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-rose-400/30 bg-rose-400/10 shadow-[0_0_50px_rgba(251,113,133,0.2)]">
            <XCircle size={65} className="text-rose-400" strokeWidth={2} />
          </div>

          <div className="mt-7 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-rose-400">
            <AlertTriangle size={16} />
            Payment Cancelled
            <AlertTriangle size={16} />
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Payment Not Completed
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400">
            Your payment was cancelled. Don&apos;t worry, you can try again
            whenever you are ready.
          </p>

          {/* Car Journey */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#0b1220] p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <h2 className="font-semibold text-white">Your Journey</h2>
                <p className="mt-1 text-xs text-slate-500">
                  The road is blocked for now!
                </p>
              </div>

              <span className="rounded-full bg-rose-400/10 px-3 py-1 text-xs font-semibold text-rose-400">
                {returned ? "Cancelled" : goingBack ? "Returning" : "On the way"}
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
                <MapPin size={20} className="text-rose-400" />
                <span className="text-[10px] text-rose-400">START</span>
              </div>

              {/* Road Block */}
              <div className="absolute bottom-8 left-[62%] z-10">
                <Construction
                  size={34}
                  className={goingBack ? "text-orange-400" : "text-slate-500"}
                />
              </div>

              {/* Destination */}
              <div className="absolute bottom-0 right-0 z-20 flex flex-col items-center opacity-40">
                <Home size={20} className="text-slate-400" />
                <span className="text-[10px] text-slate-500">DESTINATION</span>
              </div>

              {/* Moving Car */}
              <div
                className="absolute bottom-8 z-10"
                style={{
                  left: `calc((100% - 42px) * ${position})`,
                  transform: goingBack ? "scaleX(-1)" : "none",
                }}
              >
                <Car
                  size={42}
                  className="text-rose-400 drop-shadow-[0_0_12px_rgba(251,113,133,0.7)]"
                />
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              {returned
                ? "You are back at the start. Your journey was not completed."
                : goingBack
                  ? "Road blocked! Taking you back..."
                  : "Taking you to your destination..."}
            </p>
          </div>

          {/* Buttons */}
          {returned && (
            <div className="buttons-enter mt-8">
              <p className="mb-4 text-sm font-medium text-rose-400">
                Would you like to try again?
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={RETRY_LINK}
                  className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-rose-500 px-6 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-rose-400 hover:shadow-rose-500/30"
                >
                  <RotateCcw size={20} />
                  Try Again
                </Link>

                <Link
                  href="/"
                  className="flex flex-1 items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
                >
                  <Home size={20} />
                  Back to Home
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-white/5 px-6 py-5 text-center">
          <p className="text-xs text-slate-500">
            FixMate is always here to help you ❤️
          </p>
        </div>
      </section>

      <style>{`
        .cancel-shake {
          animation: cancelShake 0.8s ease-out both;
        }

        .buttons-enter {
          animation: buttonsEnter 0.5s ease-out both;
        }

        @keyframes cancelShake {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          40% {
            opacity: 1;
            transform: scale(1.1);
          }
          55% {
            transform: translateX(-10px);
          }
          70% {
            transform: translateX(10px);
          }
          85% {
            transform: translateX(-5px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes buttonsEnter {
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