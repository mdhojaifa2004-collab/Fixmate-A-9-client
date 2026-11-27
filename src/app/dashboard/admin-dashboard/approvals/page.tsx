
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ClipboardCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Check,
  X,
  RotateCcw,
} from "lucide-react";

type ApprovalStatus = "Pending" | "Approved" | "Rejected";

type Service = {
  id: number;
  title: string;
  technician: string;
  email: string;
  category: string;
  price: number;
  description: string;
  submitted: string;
  status: ApprovalStatus;
};

const initialServices: Service[] = [
  {
    id: 1,
    title: "Inverter AC PCB Repair",
    technician: "Rahim Uddin",
    email: "rahim@example.com",
    category: "AC Repair",
    price: 1500,
    description:
      "Professional inverter AC PCB diagnosis and repair service with proper testing.",
    submitted: "Nov 20, 2026",
    status: "Pending",
  },
  {
    id: 2,
    title: "Gaming Laptop Thermal Repaste",
    technician: "Nusrat Jahan",
    email: "nusrat@example.com",
    category: "Laptop Repair",
    price: 1200,
    description:
      "Gaming laptop thermal paste replacement and cooling performance check.",
    submitted: "Nov 21, 2026",
    status: "Pending",
  },
  {
    id: 3,
    title: "Smart TV Software Reset",
    technician: "Imran Khan",
    email: "imran@example.com",
    category: "TV Repair",
    price: 800,
    description:
      "Smart TV software troubleshooting, reset and basic system configuration.",
    submitted: "Nov 22, 2026",
    status: "Pending",
  },
  {
    id: 4,
    title: "Washing Machine Repair",
    technician: "Hasan Mahmud",
    email: "hasan@example.com",
    category: "Appliance Repair",
    price: 1000,
    description:
      "Washing machine inspection and common mechanical problem repair.",
    submitted: "Nov 18, 2026",
    status: "Approved",
  },
];

function StatusBadge({ status }: { status: ApprovalStatus }) {
  const styles = {
    Pending: "bg-amber-500/10 text-amber-400",
    Approved: "bg-green-500/10 text-green-400",
    Rejected: "bg-red-500/10 text-red-400",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}

export default function AdminApprovalsPage() {
  const [services, setServices] = useState(initialServices);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesSearch =
        service.title.toLowerCase().includes(search.toLowerCase()) ||
        service.technician.toLowerCase().includes(search.toLowerCase()) ||
        service.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || service.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [services, search, filter]);

  const pendingCount = services.filter(
    (service) => service.status === "Pending"
  ).length;

  const approvedCount = services.filter(
    (service) => service.status === "Approved"
  ).length;

  const rejectedCount = services.filter(
    (service) => service.status === "Rejected"
  ).length;

  const updateStatus = (id: number, status: ApprovalStatus) => {
    setServices((previous) =>
      previous.map((service) =>
        service.id === id ? { ...service, status } : service
      )
    );

    setSelectedService(null);
  };

  const stats = [
    {
      title: "Total Submissions",
      value: services.length,
      icon: ClipboardCheck,
      color: "bg-indigo-500/10 text-indigo-400",
    },
    {
      title: "Pending Review",
      value: pendingCount,
      icon: Clock,
      color: "bg-amber-500/10 text-amber-400",
    },
    {
      title: "Approved Services",
      value: approvedCount,
      icon: CheckCircle2,
      color: "bg-green-500/10 text-green-400",
    },
    {
      title: "Rejected Services",
      value: rejectedCount,
      icon: XCircle,
      color: "bg-red-500/10 text-red-400",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div>
        <h2 className="text-2xl font-bold">Service Approvals</h2>
        <p className="mt-2 text-sm text-slate-400">
          Review and manage technician service submissions.
        </p>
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
              <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}>
                <Icon size={22} />
              </div>

              <p className="text-sm text-slate-400">{stat.title}</p>
              <h3 className="mt-1 text-2xl font-bold">{stat.value}</h3>
            </div>
          );
        })}
      </div>

      {/* Approval List */}
      <section className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
        <div className="border-b border-[#253044] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold">Submitted Services</h3>
              <p className="mt-1 text-sm text-slate-400">
                Review service details before publishing.
              </p>
            </div>

            <span className="rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400">
              {pendingCount} Pending
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search service or technician..."
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="All">All Submissions</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Service Cards */}
        <div className="divide-y divide-[#253044]">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between gap-5 p-5 transition hover:bg-[#1c2940]/30 sm:flex-row sm:items-center sm:p-6"
            >
              <div className="flex min-w-0 gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <ClipboardCheck size={23} />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold">{service.title}</h3>
                    <StatusBadge status={service.status} />
                  </div>

                  <p className="mt-2 text-sm text-slate-400">
                    Technician: {service.technician}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {service.category} · Submitted {service.submitted}
                  </p>

                  <p className="mt-2 text-sm font-semibold text-indigo-400">
                    ${service.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  onClick={() => setSelectedService(service)}
                  className="flex items-center gap-2 rounded-lg border border-[#293449] px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-[#293449]"
                >
                  <Eye size={15} />
                  Details
                </button>

                {service.status === "Pending" ? (
                  <>
                    <button
                      onClick={() => updateStatus(service.id, "Approved")}
                      className="flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-500"
                    >
                      <Check size={15} />
                      Approve
                    </button>

                    <button
                      onClick={() => updateStatus(service.id, "Rejected")}
                      className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500/20"
                    >
                      <X size={15} />
                      Reject
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => updateStatus(service.id, "Pending")}
                    className="flex items-center gap-2 rounded-lg border border-[#293449] px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-[#293449]"
                  >
                    <RotateCcw size={14} />
                    Undo
                  </button>
                )}
              </div>
            </div>
          ))}

          {filteredServices.length === 0 && (
            <div className="p-12 text-center text-sm text-slate-400">
              No service submissions found.
            </div>
          )}
        </div>
      </section>

      {/* Details Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[#293449] bg-[#151e30] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold">Service Details</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Review technician submission
                </p>
              </div>

              <button
                onClick={() => setSelectedService(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-[#293449] hover:text-white"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-slate-500">Service Title</p>
                <p className="mt-1 font-semibold">{selectedService.title}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Technician</p>
                  <p className="mt-1 text-sm">{selectedService.technician}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Category</p>
                  <p className="mt-1 text-sm">{selectedService.category}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="mt-1 break-all text-sm">{selectedService.email}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Service Price</p>
                  <p className="mt-1 text-sm font-semibold text-indigo-400">
                    ${selectedService.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500">Description</p>
                <p className="mt-2 rounded-xl bg-[#101827] p-4 text-sm leading-6 text-slate-300">
                  {selectedService.description}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Submitted: {selectedService.submitted}
                </span>
                <StatusBadge status={selectedService.status} />
              </div>
            </div>

            {selectedService.status === "Pending" && (
              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  onClick={() => updateStatus(selectedService.id, "Rejected")}
                  className="rounded-xl bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-500/20"
                >
                  Reject
                </button>

                <button
                  onClick={() => updateStatus(selectedService.id, "Approved")}
                  className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-500"
                >
                  Approve Service
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
