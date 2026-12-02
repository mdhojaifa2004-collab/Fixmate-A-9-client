
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const router = useRouter();

  // আগের পেজ থাকলে সেখানে যাবে, না থাকলে হোমে যাবে
  function handleGoBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden bg-background px-6 py-12 text-center text-foreground">
      <style>{`
        @keyframes nf-drift {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          35% {
            transform: translateY(-3px) rotate(-1deg);
          }
          70% {
            transform: translateY(2px) rotate(1deg);
          }
        }

        @keyframes nf-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes nf-float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes nf-swing {
          0%, 100% {
            transform: rotate(-2deg);
          }
          50% {
            transform: rotate(2deg);
          }
        }

        @keyframes nf-cloud {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(20px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .nf-motion {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl sm:h-96 sm:w-96" />

      {/* 404 Illustration */}
      <svg
        viewBox="0 0 600 300"
        role="img"
        aria-label="A FixMate service van has taken a wrong turn on a road, representing error 404."
        className="relative z-10 h-auto w-full max-w-xl"
      >
        {/* Background 404 */}
        <text
          x="270"
          y="238"
          textAnchor="middle"
          fontSize="190"
          fontWeight="800"
          className="fill-primary/10"
        >
          404
        </text>

        {/* Clouds */}
        <g className="nf-motion animate-[nf-cloud_9s_ease-in-out_infinite_alternate]">
          <rect
            x="60"
            y="50"
            width="70"
            height="18"
            rx="9"
            className="fill-muted"
          />
          <rect
            x="80"
            y="40"
            width="36"
            height="16"
            rx="8"
            className="fill-muted"
          />
        </g>

        <g className="nf-motion animate-[nf-cloud_12s_ease-in-out_infinite_alternate]">
          <rect
            x="300"
            y="30"
            width="60"
            height="16"
            rx="8"
            className="fill-muted"
          />
        </g>

        {/* Road */}
        <rect
          x="0"
          y="250"
          width="600"
          height="40"
          className="fill-muted"
        />

        <line
          x1="0"
          y1="250"
          x2="600"
          y2="250"
          className="stroke-border"
          strokeWidth="2"
        />

        <line
          x1="0"
          y1="270"
          x2="600"
          y2="270"
          className="stroke-background"
          strokeWidth="3"
          strokeDasharray="24 16"
        />

        {/* Road Barrier */}
        <rect
          x="392"
          y="232"
          width="4"
          height="18"
          className="fill-muted-foreground"
        />
        <rect
          x="434"
          y="232"
          width="4"
          height="18"
          className="fill-muted-foreground"
        />
        <rect
          x="382"
          y="214"
          width="66"
          height="18"
          rx="3"
          className="fill-primary"
        />

        {/* Road Sign */}
        <rect
          x="516"
          y="70"
          width="8"
          height="180"
          className="fill-muted-foreground"
        />

        <rect
          x="470"
          y="62"
          width="100"
          height="56"
          rx="10"
          className="fill-primary"
        />

        <text
          x="520"
          y="102"
          textAnchor="middle"
          fontSize="30"
          fontWeight="800"
          className="fill-primary-foreground"
        >
          404
        </text>

        {/* Wrong Way Sign */}
        <g className="nf-motion origin-top [transform-box:fill-box] animate-[nf-swing_3s_ease-in-out_infinite]">
          <rect
            x="462"
            y="130"
            width="116"
            height="34"
            rx="8"
            className="fill-card stroke-border"
            strokeWidth="2"
          />

          <path
            d="M472 147 L486 137 V143 H496 V151 H486 V157 Z"
            className="fill-primary"
          />

          <text
            x="500"
            y="151"
            fontSize="11"
            fontWeight="700"
            className="fill-foreground"
          >
            WRONG WAY
          </text>
        </g>

        {/* Vehicle Shadow */}
        <ellipse
          cx="225"
          cy="252"
          rx="125"
          ry="5"
          className="fill-foreground/10"
        />

        {/* FixMate Service Vehicle */}
        <g transform="translate(40 68)">
          <g className="nf-motion origin-bottom [transform-box:fill-box] animate-[nf-drift_4s_ease-in-out_infinite]">
            {/* Vehicle Body */}
            <path
              d="M70 150 V104 Q70 92 82 92 H212 Q222 92 230 100 L258 126 H288 Q300 126 300 138 V150 Z"
              className="fill-primary"
            />

            <rect
              x="70"
              y="138"
              width="230"
              height="6"
              className="fill-primary-foreground/20"
            />

            {/* Window */}
            <path
              d="M222 102 L248 124 H222 Z"
              className="fill-background"
            />

            {/* Roof Toolbox */}
            <rect
              x="108"
              y="82"
              width="56"
              height="10"
              rx="3"
              className="fill-foreground"
            />

            {/* Brand Name */}
            <text
              x="88"
              y="126"
              fontSize="17"
              fontWeight="700"
              className="fill-primary-foreground"
            >
              FixMate
            </text>

            {/* Wheels */}
            {[115, 255].map((cx) => (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy="160"
                  r="22"
                  className="fill-foreground"
                />

                <g className="nf-motion origin-center [transform-box:fill-box] animate-[nf-spin_1.6s_linear_infinite]">
                  <circle
                    cx={cx}
                    cy="160"
                    r="12"
                    className="fill-card stroke-border"
                    strokeWidth="2"
                  />

                  <line
                    x1={cx - 12}
                    y1="160"
                    x2={cx + 12}
                    y2="160"
                    className="stroke-muted-foreground"
                    strokeWidth="2"
                  />

                  <line
                    x1={cx}
                    y1="148"
                    x2={cx}
                    y2="172"
                    className="stroke-muted-foreground"
                    strokeWidth="2"
                  />
                </g>
              </g>
            ))}
          </g>
        </g>

        {/* Confused Question Bubble */}
        <g className="nf-motion origin-center [transform-box:fill-box] animate-[nf-float_2.4s_ease-in-out_infinite]">
          <circle
            cx="300"
            cy="118"
            r="18"
            className="fill-card stroke-border"
            strokeWidth="2"
          />

          <text
            x="300"
            y="126"
            textAnchor="middle"
            fontSize="22"
            fontWeight="800"
            className="fill-primary"
          >
            ?
          </text>
        </g>
      </svg>

      {/* Page Content */}
      <div className="relative z-10 space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
          Error 404
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Oops! Wrong Turn!
        </h1>

        <p className="mx-auto max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
          Looks like our technician took a wrong turn. The page you&apos;re
          looking for couldn&apos;t be found.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <Button asChild size="lg">
          <Link href="/">Back to Home</Link>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleGoBack}
        >
          Go Back
        </Button>
      </div>
    </main>
  );
}
