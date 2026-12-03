import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[#080f1f] px-4 text-white">
      <div className="w-full max-w-xl text-center">

        {/* 404 Animation */}
        <div className="relative mx-auto mb-8 flex h-64 w-full max-w-md items-center justify-center">

          {/* Background Glow */}
          <div className="absolute h-52 w-52 rounded-full bg-indigo-500/10 blur-3xl" />

          {/* 404 Text */}
          <h1 className="relative z-10 bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-8xl font-extrabold tracking-tighter text-transparent sm:text-9xl">
            404
          </h1>

          {/* Orbit Path */}
          <div className="absolute h-52 w-52 animate-[spin_5s_linear_infinite] rounded-full border border-dashed border-indigo-400/30">

            {/* Moving Car */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2">
              <svg
                width="42"
                height="42"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-[0_0_12px_rgba(129,140,248,0.7)]"
              >
                <rect x="8" y="18" width="32" height="16" rx="5" fill="#7775F8" />
                <path d="M13 18L17 10H31L36 18" fill="#A5B4FC" />
                <path d="M18 12H30L33 18H15L18 12Z" fill="#172554" />
                <circle cx="16" cy="34" r="4" fill="#CBD5E1" stroke="#080F1F" strokeWidth="2" />
                <circle cx="33" cy="34" r="4" fill="#CBD5E1" stroke="#080F1F" strokeWidth="2" />
                <rect x="5" y="22" width="4" height="5" rx="1" fill="#C4B5FD" />
                <rect x="39" y="22" width="4" height="5" rx="1" fill="#C4B5FD" />
              </svg>
            </div>
          </div>
        </div>

        {/* Content */}
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-indigo-400">
          Page Not Found
        </p>

        <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
          Oops! Wrong Turn.
        </h2>

        <p className="mx-auto mb-9 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
          Looks like our little repair car took a wrong turn.
          The page you are looking for could not be found.
        </p>

        {/* Home Button */}
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-1 hover:shadow-indigo-500/40"
        >
          Back to Home
          <span>→</span>
        </Link>

        <p className="mt-10 text-xs text-slate-500">
          FixMate — Your Repair, Our Responsibility.
        </p>
      </div>
    </main>
  );
}