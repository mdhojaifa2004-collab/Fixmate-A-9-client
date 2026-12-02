
"use client";

import { toast } from "sonner";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { useState } from "react";
import {
  ClipboardList,
  BriefcaseBusiness,
  CheckCircle2,
  Wallet,
  ArrowRight,
  Clock,
  MapPin,
  Wrench,
  Plus,
  TrendingUp,
  CalendarDays,
} from "lucide-react";


const recentRequests = [
  {
    id: "REQ-1024",
    service: "AC Servicing",
    customer: "Rahim Ahmed",
    location: "Narsingdi",
    date: "Nov 25, 2026",
    status: "Pending",
  },
  {
    id: "REQ-1023",
    service: "Laptop Repair",
    customer: "Karim Hasan",
    location: "Dhaka",
    date: "Nov 24, 2026",
    status: "Pending",
  },
  {
    id: "REQ-1022",
    service: "Refrigerator Repair",
    customer: "Nusrat Jahan",
    location: "Narsingdi",
    date: "Nov 23, 2026",
    status: "Accepted",
  },
];

export default function TechnicianDashboard() {
  const [isAvailable, setIsAvailable] = useState(true);

  const stats = [
    {
      title: "Total Requests",
      value: "12",
      description: "All customer requests",
      icon: ClipboardList,
      color: "#6366F1",
    },
    {
      title: "Active Jobs",
      value: "04",
      description: "Currently working",
      icon: BriefcaseBusiness,
      color: "#F59E0B",
    },
    {
      title: "Completed Jobs",
      value: "08",
      description: "Successfully completed",
      icon: CheckCircle2,
      color: "#22C55E",
    },
    {
      title: "Total Earnings",
      value: "$1,500",
      description: "Your total earnings",
      icon: Wallet,
      color: "#A5B4FC",
    },
  ];

  const quickActions = [
    {
      title: "View Requests",
      description: "Manage customer repair requests",
      icon: ClipboardList,
      href: "/dashboard/technician-dashboard/requests",
      color: "#6366F1",
    },
    {
      title: "Add New Service",
      description: "Create a new service listing",
      icon: Plus,
      href: "/dashboard/technician-dashboard/my-services",
      color: "#22C55E",
    },
    {
      title: "Active Jobs",
      description: "Track your ongoing jobs",
      icon: BriefcaseBusiness,
      href: "/dashboard/technician-dashboard/active-jobs",
      color: "#F59E0B",
    },
    {
      title: "View Earnings",
      description: "Check your payment history",
      icon: Wallet,
      href: "/dashboard/technician-dashboard/earnings",
      color: "#A5B4FC",
    },
  ];

  const { data: session, isPending } = useSession();

const technicianName = isPending
  ? "Loading..."
  : session?.user?.name || "Technician";


  return (
    <div className="space-y-7">

      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-[#293449] bg-[#151D2E] p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#A5B4FC]">
            Technician Dashboard
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
            Welcome back, {technicianName}!
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#94A3B8]">
            Here is your work summary. Manage your requests, track active
            jobs and monitor your earnings from one place.
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-[#94A3B8]">
            <CalendarDays size={16} />
            <span>December 2, 2026</span>
          </div>
        </div>
          

        {/* Availability */}
        <div className="min-w-[220px] rounded-xl border border-[#293449] bg-[#090F1D] p-4">
          <p className="text-sm font-medium text-[#F8FAFC]">
            Availability Status
          </p>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  isAvailable ? "bg-[#22C55E]" : "bg-[#EF4444]"
                }`}
              />

              <span
                className={`text-sm font-semibold ${
                  isAvailable ? "text-[#22C55E]" : "text-[#EF4444]"
                }`}
              >
                {isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>

            <button
              onClick={() => setIsAvailable(!isAvailable)}
              aria-label="Toggle availability"
              className={`relative h-6 w-11 rounded-full transition ${
                isAvailable ? "bg-[#6366F1]" : "bg-[#475569]"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  isAvailable ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>

          <p className="mt-3 text-xs leading-5 text-[#64748B]">
            {isAvailable
              ? "Customers can send you new service requests."
              : "You are not accepting new requests right now."}
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#F8FAFC]">
            Overview Statistics
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Your overall work performance at a glance.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 transition hover:border-[#6366F1]/50"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${stat.color}20` }}
                  >
                    <Icon size={22} style={{ color: stat.color }} />
                  </div>

                  <TrendingUp size={17} className="text-[#64748B]" />
                </div>

                <p className="mt-5 text-sm text-[#94A3B8]">
                  {stat.title}
                </p>

                <h3 className="mt-1 text-2xl font-bold text-[#F8FAFC]">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-[#64748B]">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#F8FAFC]">
            Quick Actions
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Quickly access your important dashboard pages.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group rounded-2xl border border-[#293449] bg-[#151D2E] p-5 transition hover:-translate-y-1 hover:border-[#6366F1]/60"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${action.color}20` }}
                  >
                    <Icon size={21} style={{ color: action.color }} />
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-[#64748B] transition group-hover:translate-x-1 group-hover:text-[#A5B4FC]"
                  />
                </div>

                <h3 className="mt-4 font-semibold text-[#F8FAFC]">
                  {action.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#94A3B8]">
                  {action.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Requests */}
      <section className="overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#293449] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#F8FAFC]">
              Recent Requests
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Your latest customer service requests.
            </p>
          </div>

          <Link
            href="/dashboard/technician-dashboard/requests"
            className="flex items-center gap-2 text-sm font-medium text-[#A5B4FC] hover:text-white"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="divide-y divide-[#293449]">
          {recentRequests.map((request) => (
            <div
              key={request.id}
              className="flex flex-col justify-between gap-4 p-5 transition hover:bg-[#1B263A] sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/15 text-[#A5B4FC]">
                  <Wrench size={20} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#F8FAFC]">
                    {request.service}
                  </h3>

                  <p className="mt-1 text-sm text-[#94A3B8]">
                    {request.customer} · {request.id}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-[#64748B]">
                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {request.location}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock size={13} />
                      {request.date}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:justify-end">
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                    request.status === "Pending"
                      ? "bg-[#6366F1]/15 text-[#A5B4FC]"
                      : "bg-[#22C55E]/15 text-[#22C55E]"
                  }`}
                >
                  {request.status}
                </span>

                <Link
                  href="/dashboard/technician-dashboard/requests"
                  className="rounded-lg border border-[#293449] px-3 py-2 text-xs font-medium text-[#CBD5E1] transition hover:border-[#6366F1] hover:text-white"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
