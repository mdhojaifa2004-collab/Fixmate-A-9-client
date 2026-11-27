
"use client";

import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  Wallet,
  CalendarDays,
  Users,
  Wrench,
  Download,
  Search,
  TrendingUp,
  CheckCircle2,
  Clock,
  XCircle,
  BarChart3,
} from "lucide-react";

// Demo analytics data.
// Backend API connect korar por ekhane MongoDB data ashbe.
const monthlyData = [
  { month: "Jan", revenue: 18000, bookings: 35, users: 42, completed: 23, inProgress: 7, pending: 3, cancelled: 2 },
  { month: "Feb", revenue: 24000, bookings: 42, users: 48, completed: 27, inProgress: 9, pending: 4, cancelled: 2 },
  { month: "Mar", revenue: 21000, bookings: 38, users: 39, completed: 24, inProgress: 8, pending: 4, cancelled: 2 },
  { month: "Apr", revenue: 32000, bookings: 55, users: 55, completed: 36, inProgress: 11, pending: 5, cancelled: 3 },
  { month: "May", revenue: 28000, bookings: 48, users: 51, completed: 31, inProgress: 10, pending: 4, cancelled: 3 },
  { month: "Jun", revenue: 39000, bookings: 65, users: 63, completed: 42, inProgress: 13, pending: 7, cancelled: 3 },
  { month: "Jul", revenue: 35000, bookings: 58, users: 59, completed: 38, inProgress: 12, pending: 5, cancelled: 3 },
  { month: "Aug", revenue: 46000, bookings: 74, users: 72, completed: 48, inProgress: 15, pending: 7, cancelled: 4 },
  { month: "Sep", revenue: 42000, bookings: 69, users: 65, completed: 45, inProgress: 14, pending: 6, cancelled: 4 },
  { month: "Oct", revenue: 52000, bookings: 85, users: 81, completed: 55, inProgress: 17, pending: 8, cancelled: 5 },
  { month: "Nov", revenue: 48000, bookings: 78, users: 74, completed: 51, inProgress: 15, pending: 8, cancelled: 4 },
  { month: "Dec", revenue: 61000, bookings: 96, users: 90, completed: 62, inProgress: 19, pending: 10, cancelled: 5 },
];

const serviceData = [
  { name: "AC Repair", bookings: 280 },
  { name: "Laptop Repair", bookings: 200 },
  { name: "Mobile Repair", bookings: 160 },
  { name: "Home Appliance", bookings: 160 },
];

const COLORS = ["#22C55E", "#F59E0B", "#6366F1", "#EF4444"];

const periodOptions = [
  { label: "Last 3 Months", value: "3" },
  { label: "Last 6 Months", value: "6" },
  { label: "This Year", value: "year" },
  { label: "All Time", value: "all" },
];

const formatMoney = (value: number) =>
  `$ ${value.toLocaleString("en-IN")}`;

export default function AdminAnalyticsPage() {
  const [period, setPeriod] = useState("year");
  const [searchService, setSearchService] = useState("");

  // Period-wise data filtering
  const filteredData = useMemo(() => {
    if (period === "3") return monthlyData.slice(-3);
    if (period === "6") return monthlyData.slice(-6);
    return monthlyData;
  }, [period]);

  // Dynamic statistics calculation
  const analytics = useMemo(() => {
    return filteredData.reduce(
      (total, item) => ({
        revenue: total.revenue + item.revenue,
        bookings: total.bookings + item.bookings,
        users: total.users + item.users,
        completed: total.completed + item.completed,
        inProgress: total.inProgress + item.inProgress,
        pending: total.pending + item.pending,
        cancelled: total.cancelled + item.cancelled,
      }),
      {
        revenue: 0,
        bookings: 0,
        users: 0,
        completed: 0,
        inProgress: 0,
        pending: 0,
        cancelled: 0,
      }
    );
  }, [filteredData]);

  const completionRate =
    analytics.bookings > 0
      ? Math.round(
          (analytics.completed / analytics.bookings) * 100
        )
      : 0;

  // Booking chart data
  const bookingChartData = [
    { name: "Completed", value: analytics.completed },
    { name: "In Progress", value: analytics.inProgress },
    { name: "Pending", value: analytics.pending },
    { name: "Cancelled", value: analytics.cancelled },
  ];

  // Popular services search and ranking
  const filteredServices = useMemo(() => {
    const total = serviceData.reduce(
      (sum, item) => sum + item.bookings,
      0
    );

    return serviceData
      .filter((item) =>
        item.name.toLowerCase().includes(searchService.toLowerCase())
      )
      .map((item) => ({
        ...item,
        percentage: Math.round((item.bookings / total) * 100),
      }))
      .sort((a, b) => b.bookings - a.bookings);
  }, [searchService]);

  const maxServiceBookings = Math.max(
    ...serviceData.map((item) => item.bookings),
    1
  );

  const stats = [
    {
      title: "Total Revenue",
      value: formatMoney(analytics.revenue),
      description: "Successful payment revenue",
      icon: Wallet,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
    },
    {
      title: "Total Bookings",
      value: analytics.bookings.toLocaleString("en-IN"),
      description: "All booking requests",
      icon: CalendarDays,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "New Users",
      value: analytics.users.toLocaleString("en-IN"),
      description: "Users registered in period",
      icon: Users,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      title: "Active Services",
      value: "156",
      description: "Platform service listings",
      icon: Wrench,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  // CSV Export
  const exportReport = () => {
    const rows = [
      ["FIXMATE ANALYTICS REPORT"],
      ["Selected Period", periodOptions.find((p) => p.value === period)?.label],
      [],
      ["SUMMARY"],
      ["Total Revenue", analytics.revenue],
      ["Total Bookings", analytics.bookings],
      ["New Users", analytics.users],
      ["Completion Rate", `${completionRate}%`],
      [],
      ["MONTHLY PERFORMANCE"],
      [
        "Month",
        "Revenue",
        "Bookings",
        "Users",
        "Completed",
        "In Progress",
        "Pending",
        "Cancelled",
      ],
      ...filteredData.map((item) => [
        item.month,
        item.revenue,
        item.bookings,
        item.users,
        item.completed,
        item.inProgress,
        item.pending,
        item.cancelled,
      ]),
      [],
      ["POPULAR SERVICES"],
      ["Service", "Bookings", "Percentage"],
      ...filteredServices.map((item) => [
        item.name,
        item.bookings,
        `${item.percentage}%`,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `fixmate-analytics-${period}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const bookingColors = [
    "#22C55E",
    "#F59E0B",
    "#6366F1",
    "#EF4444",
  ];

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">
            Analytics & Reports
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Monitor your platform performance and business growth.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-xl border border-[#293449] bg-[#151e30] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
          >
            {periodOptions.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <button
            onClick={exportReport}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            <Download size={17} />
            Export Report
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#253044] bg-[#151e30] p-5"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
              >
                <Icon size={22} />
              </div>

              <p className="mt-4 text-sm text-slate-400">
                {stat.title}
              </p>
              <h3 className="mt-1 text-2xl font-bold">
                {stat.value}
              </h3>
              <p className="mt-2 text-xs text-slate-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Revenue Bar Chart */}
      <section className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 sm:p-6">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold">
              Revenue Overview
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Monthly revenue performance
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-slate-400">
              Total Revenue
            </p>
            <h3 className="text-xl font-bold">
              {formatMoney(analytics.revenue)}
            </h3>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={filteredData}
              margin={{ top: 10, right: 10, left: 5, bottom: 5 }}
            >
              <CartesianGrid
                stroke="#293449"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="#94A3B8"
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                stroke="#94A3B8"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$ ${value / 1000}k`}
              />

              <Tooltip
                cursor={{ fill: "#293449", opacity: 0.35 }}
                contentStyle={{
                  backgroundColor: "#101827",
                  border: "1px solid #293449",
                  borderRadius: "12px",
                  color: "#F8FAFC",
                }}
                formatter={(value) => [
                  formatMoney(Number(value ?? 0)),
                  "Revenue",
                ]}
              />

              <Bar
                dataKey="revenue"
                name="Revenue"
                fill="#6366F1"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Booking Line Chart */}
      <section className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 sm:p-6">
        <div className="mb-7">
          <h3 className="text-lg font-bold">
            Booking Trends
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Monthly booking activity
          </p>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={filteredData}
              margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                stroke="#293449"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="#94A3B8"
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                stroke="#94A3B8"
                tickLine={false}
                axisLine={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#101827",
                  border: "1px solid #293449",
                  borderRadius: "12px",
                  color: "#F8FAFC",
                }}
              />

              <Legend />

              <Line
                type="monotone"
                dataKey="bookings"
                name="Total Bookings"
                stroke="#818CF8"
                strokeWidth={3}
                dot={{ fill: "#818CF8", r: 4 }}
                activeDot={{ r: 7 }}
              />

              <Line
                type="monotone"
                dataKey="completed"
                name="Completed"
                stroke="#22C55E"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Booking and Performance */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Booking Status */}
        <section className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 sm:p-6">
          <h3 className="text-lg font-bold">
            Booking Overview
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Booking status distribution
          </p>

          <div className="mt-5 h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={bookingChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                >
                  {bookingChartData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={bookingColors[index]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#101827",
                    border: "1px solid #293449",
                    borderRadius: "12px",
                    color: "#F8FAFC",
                  }}
                />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-5 space-y-5">
            {bookingChartData.map((item, index) => {
              const percentage =
                analytics.bookings > 0
                  ? Math.round(
                      (item.value / analytics.bookings) * 100
                    )
                  : 0;

              return (
                <div key={item.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-300">
                      {item.name}
                    </span>
                    <span className="font-semibold">
                      {item.value} ({percentage}%)
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#293449]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: bookingColors[index],
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Completion Rate */}
        <section className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 sm:p-6">
          <h3 className="text-lg font-bold">
            Booking Performance
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Completion rate for selected period
          </p>

          <div className="mt-8 flex flex-col items-center">
            <div
              className="relative flex h-48 w-48 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#22C55E ${completionRate * 3.6}deg, #293449 0deg)`,
              }}
            >
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-[#151e30]">
                <span className="text-4xl font-bold">
                  {completionRate}%
                </span>
                <span className="mt-1 text-xs text-slate-400">
                  Completed
                </span>
              </div>
            </div>

            <div className="mt-8 grid w-full grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#101827] p-4">
                <CheckCircle2 className="mb-2 text-green-400" size={20} />
                <p className="text-xl font-bold">
                  {analytics.completed}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Completed
                </p>
              </div>

              <div className="rounded-xl bg-[#101827] p-4">
                <Clock className="mb-2 text-amber-400" size={20} />
                <p className="text-xl font-bold">
                  {analytics.inProgress}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  In Progress
                </p>
              </div>

              <div className="rounded-xl bg-[#101827] p-4">
                <CalendarDays className="mb-2 text-indigo-400" size={20} />
                <p className="text-xl font-bold">
                  {analytics.pending}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Pending
                </p>
              </div>

              <div className="rounded-xl bg-[#101827] p-4">
                <XCircle className="mb-2 text-red-400" size={20} />
                <p className="text-xl font-bold">
                  {analytics.cancelled}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Cancelled
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Popular Services */}
      <section className="rounded-2xl border border-[#253044] bg-[#151e30] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold">
              Popular Services
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Most requested service categories
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              value={searchService}
              onChange={(e) => setSearchService(e.target.value)}
              placeholder="Search services..."
              className="w-full rounded-xl border border-[#293449] bg-[#101827] py-2.5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="mt-7 space-y-6">
          {filteredServices.map((service, index) => (
            <div key={service.name}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#101827] text-xs font-bold text-slate-400">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-slate-300">
                    {service.name}
                  </span>
                </div>

                <span className="text-sm font-semibold">
                  {service.bookings} bookings · {service.percentage}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-[#293449]">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                  style={{
                    width: `${(service.bookings / maxServiceBookings) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}

          {filteredServices.length === 0 && (
            <div className="rounded-xl border border-dashed border-[#293449] py-10 text-center">
              <Wrench className="mx-auto mb-3 text-slate-500" size={28} />
              <p className="text-sm font-medium text-slate-300">
                No services found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try another service name.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Monthly Performance Table */}
      <section className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
        <div className="border-b border-[#253044] p-5">
          <h3 className="text-lg font-bold">
            Monthly Performance
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Detailed monthly analytics report
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-[#101827] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-4">Month</th>
                <th className="px-5 py-4">Revenue</th>
                <th className="px-5 py-4">Bookings</th>
                <th className="px-5 py-4">New Users</th>
                <th className="px-5 py-4">Completed</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#253044]">
              {filteredData.map((item) => (
                <tr key={item.month} className="hover:bg-[#1c2940]/50">
                  <td className="px-5 py-4 text-sm font-semibold">
                    {item.month}
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-indigo-400">
                    {formatMoney(item.revenue)}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-300">
                    {item.bookings}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-300">
                    {item.users}
                  </td>
                  <td className="px-5 py-4 text-sm text-green-400">
                    {item.completed}
                  </td>
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-slate-400">
                    No analytics data available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
