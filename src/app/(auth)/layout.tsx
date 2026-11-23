import Link from "next/link";
import { Clock, MapPin, ShieldCheck, Wrench } from "lucide-react";
const POINTS = [
  { icon: ShieldCheck, text: "Every technician is ID-verified" },
  { icon: Clock, text: "Starting prices shown before you book" },
  { icon: MapPin, text: "Live status from booking to payment" },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-xl font-extrabold text-[#F8FAFC]">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#6366F1]">
        <Wrench className="h-5 w-5" />
      </span>
      FixMate
    </Link>
  );
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#090F1D] text-[#F8FAFC]">
      {/* Brand panel, hidden on small screens */}
      <aside className="hidden flex-[1_1_46%] flex-col justify-between border-r border-[#293449] bg-[radial-gradient(80%_60%_at_0%_0%,rgba(99,102,241,0.28),#151D2E_70%)] p-12 lg:flex">
        <Logo />
        <div>
          <h2 className="max-w-[460px] text-[clamp(30px,3.4vw,44px)] font-extrabold leading-[1.1] tracking-tight">
            Know who is coming, what it costs and when it will be done.
          </h2>
          <ul className="mt-9 grid max-w-[420px] gap-[18px]">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3.5">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-[10px] bg-[#6366F1]/15 text-[#A5B4FC]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[15px]">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-[13px] text-[#94A3B8]">© 2026 FixMate</p>
      </aside>

      {/* Form side */}
      <main className="grid flex-[1_1_54%] place-items-center px-6 py-10">
        <div className="w-full max-w-[420px]">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}