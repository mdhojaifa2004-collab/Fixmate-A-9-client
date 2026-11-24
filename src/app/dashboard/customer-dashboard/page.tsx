
const stats = [
  {
    title: "Total Requests",
    value: "12",
    description: "All repair requests",
    icon: "📋",
  },
  {
    title: "Active Jobs",
    value: "03",
    description: "Currently in progress",
    icon: "🔧",
  },
  {
    title: "Completed Jobs",
    value: "09",
    description: "Successfully completed",
    icon: "✅",
  },
];

const recentBookings = [
  {
    id: "FM-1001",
    service: "Laptop Repair",
    date: "Nov 20, 2026",
    status: "In Progress",
    amount: "৳1,500",
  },
  {
    id: "FM-1002",
    service: "AC Servicing",
    date: "Nov 18, 2026",
    status: "Completed",
    amount: "৳2,000",
  },
  {
    id: "FM-1003",
    service: "Mobile Repair",
    date: "Nov 16, 2026",
    status: "Requested",
    amount: "৳800",
  },
];

const statusStyles: Record<string, string> = {
  "Requested": "bg-blue-500/10 text-blue-400",
  "Accepted": "bg-indigo-500/10 text-indigo-400",
  "In Progress": "bg-amber-500/10 text-amber-400",
  "Completed": "bg-green-500/10 text-green-400",
};

export default function CustomerDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <p className="text-sm text-indigo-400 font-medium">
          Customer Dashboard
        </p>
        <h1 className="mt-2 text-2xl md:text-3xl font-bold text-white">
          Welcome back!
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Manage your repair requests and track your services.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-[#293449] bg-[#151D2E] p-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{stat.title}</p>
              <span className="text-2xl">{stat.icon}</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-white">
              {stat.value}
            </h2>

            <p className="mt-2 text-xs text-slate-500">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#293449] p-5">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Recent Bookings
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Your latest repair requests
            </p>
          </div>

          <a
            href="/dashboard/customer-dashboard/bookings"
            className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
          >
            View All →
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-[#0F1728] text-xs uppercase text-slate-400">
              <tr>
                <th className="px-5 py-4">Booking ID</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Amount</th>
              </tr>
            </thead>

            <tbody>
              {recentBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t border-[#293449] text-sm"
                >
                  <td className="px-5 py-4 text-indigo-400">
                    {booking.id}
                  </td>
                  <td className="px-5 py-4 text-white">
                    {booking.service}
                  </td>
                  <td className="px-5 py-4 text-slate-400">
                    {booking.date}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusStyles[booking.status]
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-white">
                    {booking.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
