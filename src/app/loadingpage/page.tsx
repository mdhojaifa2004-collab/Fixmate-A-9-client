import { Wrench } from "lucide-react";

export default function LoadingPage() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="relative flex min-h-dvh flex-col items-center overflow-hidden bg-background px-6 py-8 text-foreground"
    >
      {/* Animation keyframes (global CSS-এ হাত দিতে হচ্ছে না) */}
      <style>{`
        @keyframes fm-spin { to { transform: rotate(360deg); } }
        @keyframes fm-shake {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(-1.5px, 0.5px) rotate(-0.3deg); }
          50% { transform: translate(1.5px, -0.5px) rotate(0.3deg); }
          75% { transform: translate(-1px, 0) rotate(-0.2deg); }
        }
        @keyframes fm-puff {
          0% { opacity: 0; transform: translate(0, 0) scale(0.6); }
          20% { opacity: 0.7; }
          100% { opacity: 0; transform: translate(12px, -34px) scale(1.7); }
        }
        @keyframes fm-slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>

      {/* Soft background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl sm:h-96 sm:w-96" />

      {/* Brand */}
      <header className="relative z-10 flex items-center gap-2">
        <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
          <Wrench className="size-5" />
        </span>
        <span className="text-xl font-semibold tracking-tight">FixMate</span>
      </header>

      {/* Center content */}
      <section className="relative z-10 flex w-full flex-1 flex-col items-center justify-center gap-6 text-center">
        {/* Vehicle illustration */}
        <svg
          viewBox="0 0 400 220"
          aria-hidden="true"
          className="h-auto w-full max-w-sm sm:max-w-md"
        >
          {/* Road */}
          <rect x="0" y="182" width="400" height="38" className="fill-muted" />
          <line x1="0" y1="182" x2="400" y2="182" className="stroke-border" strokeWidth="2" />
          <line
            x1="0"
            y1="203"
            x2="400"
            y2="203"
            className="stroke-background"
            strokeWidth="3"
            strokeDasharray="22 16"
          />

          {/* Shadow under the van */}
          <ellipse cx="185" cy="184" rx="125" ry="5" className="fill-foreground/10" />

          {/* Van (shakes in place) */}
          <g className="origin-bottom [transform-box:fill-box] animate-[fm-shake_0.45s_ease-in-out_infinite] motion-reduce:animate-none">
            {/* Body */}
            <path
              d="M70 150 V104 Q70 92 82 92 H212 Q222 92 230 100 L258 126 H288 Q300 126 300 138 V150 Z"
              className="fill-primary"
            />
            {/* Stripe */}
            <rect x="70" y="138" width="230" height="6" className="fill-primary-foreground/20" />
            {/* Window */}
            <path d="M222 102 L248 124 H222 Z" className="fill-background" />
            {/* Roof toolbox */}
            <rect x="108" y="82" width="56" height="10" rx="3" className="fill-foreground" />
            {/* Brand text */}
            <text
              x="88"
              y="126"
              className="fill-primary-foreground"
              fontSize="17"
              fontWeight="700"
            >
              FixMate
            </text>

            {/* Wheels */}
            {[115, 255].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="160" r="22" className="fill-foreground" />
                <g
                  className="origin-center [transform-box:fill-box] animate-[fm-spin_0.6s_linear_infinite] motion-reduce:animate-none"
                >
                  <circle cx={cx} cy="160" r="12" className="fill-card stroke-border" strokeWidth="2" />
                  <line x1={cx - 12} y1="160" x2={cx + 12} y2="160" className="stroke-muted-foreground" strokeWidth="2" />
                  <line x1={cx} y1="148" x2={cx} y2="172" className="stroke-muted-foreground" strokeWidth="2" />
                </g>
              </g>
            ))}
          </g>

          {/* Smoke from the hood (minor problem) */}
          {[0, 0.7, 1.4].map((delay) => (
            <circle
              key={delay}
              cx="282"
              cy="120"
              r="7"
              style={{ animationDelay: `${delay}s` }}
              className="origin-center [transform-box:fill-box] fill-muted-foreground/40 opacity-0 animate-[fm-puff_2.1s_ease-out_infinite] motion-reduce:animate-none"
            />
          ))}
        </svg>

        {/* Text */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            We&apos;re Getting Things Ready!
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Our technician is getting ready to serve you.
          </p>
        </div>

        {/* Indeterminate loading bar (fake percentage নেই) */}
        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-muted sm:w-56">
          <div className="h-full w-1/3 rounded-full bg-primary animate-[fm-slide_1.4s_ease-in-out_infinite] motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-60" />
        </div>

        <p className="text-sm text-muted-foreground/80">
          Just a moment, we&apos;re preparing your experience.
        </p>
      </section>
    </main>
  );
}