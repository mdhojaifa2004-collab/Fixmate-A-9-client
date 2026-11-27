import Link from "next/link";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#0b0506] px-4 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-[#293449] bg-[#151D2E] p-8 text-center shadow-2xl sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-500/10 text-4xl text-amber-400">
          !
        </div>

        <h1 className="mt-6 text-3xl font-bold text-white">
          Payment Cancelled
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-400">
          Your payment was not completed. No payment confirmation has been
          recorded.
        </p>

        <p className="mt-2 text-sm text-slate-500">
          You can return to your bookings and try again when you are ready.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard/customer-dashboard/bookings"
            className="flex-1 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Back to Bookings
          </Link>

          <Link
            href="/dashboard/customer-dashboard/payments"
            className="flex-1 rounded-xl border border-[#293449] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-[#293449]"
          >
            Payment History
          </Link>
        </div>
      </section>
    </main>
  );
}