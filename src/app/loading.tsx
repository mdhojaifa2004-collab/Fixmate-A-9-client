export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[#080f1f] px-4 text-white">
      <div className="w-full max-w-md text-center">

        {/* FixMate Logo */}
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-violet-600 shadow-lg shadow-indigo-500/30">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a6 6 0 0 1-7.9 7.9l-6.8 6.8a2.1 2.1 0 0 1-3-3l6.8-6.8a6 6 0 0 1 7.9-7.9z" />
            </svg>
          </div>

          <span className="text-2xl font-bold tracking-tight">
            FixMate
          </span>
        </div>

        {/* Moving Car Animation */}
        <div className="relative mx-auto mb-12 h-28 max-w-sm overflow-hidden">

          {/* Glow */}
          <div className="absolute bottom-5 left-1/2 h-12 w-40 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-2xl" />

          {/* Road */}
          <div className="absolute bottom-5 left-0 h-1 w-full rounded-full bg-slate-700" />

          {/* Road Dashes */}
          <div className="absolute bottom-[17px] flex w-full animate-[roadMove_1s_linear_infinite] gap-8">
            {Array.from({ length: 12 }).map((_, index) => (
              <span
                key={index}
                className="h-0.5 w-7 shrink-0 rounded-full bg-indigo-400/60"
              />
            ))}
          </div>

          {/* Car */}
          <div className="absolute bottom-5 animate-[carMove_2.5s_ease-in-out_infinite_alternate]">
            <svg
              width="90"
              height="65"
              viewBox="0 0 100 70"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_0_14px_rgba(129,140,248,0.5)]"
            >
              {/* Car Body */}
              <path
                d="M12 39L18 25C20 20 25 17 31 17H66C72 17 76 21 79 27L86 39V49H12V39Z"
                fill="#7775F8"
              />

              {/* Windows */}
              <path
                d="M29 21H45V36H22L29 21Z"
                fill="#172554"
              />
              <path
                d="M50 21H65C69 21 72 24 74 28L78 36H50V21Z"
                fill="#172554"
              />

              {/* Front Light */}
              <rect x="82" y="39" width="5" height="6" rx="2" fill="#C4B5FD" />

              {/* Wheels */}
              <circle cx="29" cy="49" r="9" fill="#0F172A" stroke="#CBD5E1" strokeWidth="3" />
              <circle cx="29" cy="49" r="3" fill="#818CF8" />

              <circle cx="70" cy="49" r="9" fill="#0F172A" stroke="#CBD5E1" strokeWidth="3" />
              <circle cx="70" cy="49" r="3" fill="#818CF8" />
            </svg>
          </div>
        </div>

        {/* Loading Text */}
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-indigo-400">
          Preparing Your Experience
        </p>

        <h1 className="mb-3 text-2xl font-bold sm:text-3xl">
          Getting Things Ready
        </h1>

        <p className="mx-auto max-w-sm text-sm leading-7 text-slate-400">
          Our little repair car is on its way.
          Please wait while we prepare everything for you.
        </p>

        {/* Loading Dots */}
        <div className="mt-8 flex justify-center gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:150ms]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:300ms]" />
        </div>

        <p className="mt-9 text-xs text-slate-500">
          FixMate — Your Repair, Our Responsibility.
        </p>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes carMove {
          from {
            left: 5%;
            transform: translateY(0);
          }
          to {
            left: calc(100% - 95px);
            transform: translateY(-5px);
          }
        }

        @keyframes roadMove {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-36px);
          }
        }
      `}</style>
    </main>
  );
}