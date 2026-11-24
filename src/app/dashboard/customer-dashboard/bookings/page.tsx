
const bookings = [
  {
    id: "FM-1001",
    service: "Laptop Repair",
    technician: "Not Assigned",
    date: "November 28, 2026",
    amount: "৳1,500",
    status: "Requested",
    payment: "Unpaid",
  },
  {
    id: "FM-1002",
    service: "AC Servicing",
    technician: "Rahim Ahmed",
    date: "November 22, 2026",
    amount: "৳2,000",
    status: "In Progress",
    payment: "Unpaid",
  },
  {
    id: "FM-1003",
    service: "Mobile Repair",
    technician: "Karim Hasan",
    date: "November 18, 2026",
    amount: "৳800",
    status: "Completed",
    payment: "Unpaid",
  },
];

const statusStyles: Record<string, string> = {
  Requested: "bg-blue-500/10 text-blue-400",
  Accepted: "bg-indigo-500/10 text-indigo-400",
  "In Progress": "bg-amber-500/10 text-amber-400",
  Completed: "bg-green-500/10 text-green-400",
};

export default function CustomerBookingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-indigo-400">
          Customer Dashboard
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">
          My Bookings
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          View and manage all your repair requests.
        </p>
      </div>

      <div className="grid gap-5">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 md:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs text-indigo-400">{booking.id}</p>
                <h2 className="mt-2 text-xl font-semibold text-white">
                  {booking.service}
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Technician: {booking.technician}
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Preferred Date: {booking.date}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  statusStyles[booking.status]
                }`}
              >
                {booking.status}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#293449] pt-5">
              <div>
                <p className="text-xs text-slate-500">Final Amount</p>
                <p className="mt-1 font-semibold text-white">
                  {booking.amount}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Payment: {booking.payment}
                </p>
              </div>

              <div className="flex gap-3">
                {booking.status === "Requested" && (
                  <button
                    type="button"
                    className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
                    disabled
                    title="Cancel API will be connected later"
                  >
                    Cancel
                  </button>
                )}

                {booking.status === "Completed" &&
                  booking.payment === "Unpaid" && (
                    <button
                      type="button"
                      className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                      disabled
                      title="Stripe payment will be connected later"
                    >
                      Pay Now
                    </button>
                  )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
