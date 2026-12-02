
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ClipboardCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Check,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { apiGet, apiPatch, getApiErrorMessage } from "@/lib/api";

type ApprovalStatus = "Pending" | "Approved" | "Rejected" | "Unreviewed";
type ApprovalFilter = "All" | ApprovalStatus;

type Service = {
  _id: string;
  title?: string;
  name?: string;
  tech?: string;
  technicianName?: string;
  technicianEmail?: string;
  email?: string;
  cat?: string;
  category?: string;
  price?: number | string | null;
  description?: string;
  createdAt?: string | null;
  submitted?: string;
  approvalStatus?: string | null;
  isAvailable?: boolean | null;
};

type ServicesResponse = {
  success: boolean;
  count: number;
  items: Service[];
};

type ApprovalResponse = {
  success: boolean;
  service: Service;
};

function getApprovalStatus(status?: string | null): ApprovalStatus {
  switch (status?.toLowerCase()) {
    case "pending":
      return "Pending";
    case "approved":
      return "Approved";
    case "rejected":
      return "Rejected";
    default:
      return "Unreviewed";
  }
}

function getServiceTitle(service: Service): string {
  return service.title || service.name || "Untitled service";
}

function getTechnicianName(service: Service): string {
  return service.tech || service.technicianName || "Not provided";
}

function getCategory(service: Service): string {
  return service.cat || service.category || "Not provided";
}

function formatPrice(price?: number | string | null): string {
  if (price == null || price === "") return "Not provided";

  const amount = Number(price);

  return Number.isFinite(amount)
    ? `$${amount.toLocaleString("en-IN")}`
    : "Not provided";
}

function formatSubmittedDate(service: Service): string {
  const value = service.createdAt || service.submitted;

  if (!value) return "Date not available";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}

function StatusBadge({ status }: { status: ApprovalStatus }) {
  const styles = {
    Pending: "bg-amber-500/10 text-amber-400",
    Approved: "bg-green-500/10 text-green-400",
    Rejected: "bg-red-500/10 text-red-400",
    Unreviewed: "bg-amber-500/10 text-amber-400",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function AdminApprovalsPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [updatingServiceId, setUpdatingServiceId] = useState<string | null>(
    null
  );
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ApprovalFilter>("All");
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Load all service submissions for Admin review.
  useEffect(() => {
    let cancelled = false;

    apiGet<ServicesResponse>("/api/admin/services")
      .then((response) => {
        if (!response.success || !Array.isArray(response.items)) {
          throw new Error(
            "The Admin services API returned an invalid response."
          );
        }

        if (response.items.some((service) => !service._id)) {
          throw new Error("A service record is missing its MongoDB _id.");
        }

        if (!cancelled) {
          setServices(response.items);
          setLoadError(null);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          const message = getApiErrorMessage(
            error,
            "Could not load service submissions."
          );

          setLoadError(message);
          toast.error(message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Search and filter services.
  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const title = getServiceTitle(service).toLowerCase();
      const technician = getTechnicianName(service).toLowerCase();
      const category = getCategory(service).toLowerCase();
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        title.includes(searchTerm) ||
        technician.includes(searchTerm) ||
        category.includes(searchTerm);

      const matchesFilter =
        filter === "All" ||
        getApprovalStatus(service.approvalStatus) === filter;

      return matchesSearch && matchesFilter;
    });
  }, [services, search, filter]);

  const pendingCount = services.filter((service) =>
    ["Pending", "Unreviewed"].includes(
      getApprovalStatus(service.approvalStatus)
    )
  ).length;

  const approvedCount = services.filter(
    (service) => getApprovalStatus(service.approvalStatus) === "Approved"
  ).length;

  const rejectedCount = services.filter(
    (service) => getApprovalStatus(service.approvalStatus) === "Rejected"
  ).length;

  // Approve or reject a service.
  async function updateStatus(id: string, status: "approved" | "rejected") {
    setUpdatingServiceId(id);
    setActionError(null);

    try {
      const response = await apiPatch<ApprovalResponse>(
        `/api/admin/services/${encodeURIComponent(id)}/approval`,
        { status }
      );

      if (!response.success || !response.service?._id) {
        throw new Error(
          "The service approval API returned an invalid response."
        );
      }

      const updatedService = response.service;

      setServices((previous) =>
        previous.map((service) =>
          service._id === updatedService._id ? updatedService : service
        )
      );

      setSelectedService(null);

      // Show success only after the API confirms the update.
      toast.success(
        status === "approved"
          ? "Service approved successfully!"
          : "Service rejected successfully!"
      );
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Could not update this service."
      );

      setActionError(message);
      toast.error(message);
    } finally {
      setUpdatingServiceId(null);
    }
  }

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
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
              >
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
              onChange={(e) => setFilter(e.target.value as ApprovalFilter)}
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="All">All Submissions</option>
              <option value="Unreviewed">Unreviewed</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {actionError && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
            >
              {actionError}
            </p>
          )}
        </div>

        {/* Service Cards */}
        <div className="divide-y divide-[#253044]">
          {loading ? (
            <div className="p-12 text-center text-sm text-slate-400">
              Loading service submissions...
            </div>
          ) : loadError ? (
            <div role="alert" className="p-12 text-center text-sm text-red-400">
              {loadError}
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-400">
              {services.length === 0
                ? "No service submissions found."
                : "No services match your search or filter."}
            </div>
          ) : (
            filteredServices.map((service) => (
              <div
                key={service._id}
                className="flex flex-col justify-between gap-5 p-5 transition hover:bg-[#1c2940]/30 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex min-w-0 gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <ClipboardCheck size={23} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-semibold">
                        {getServiceTitle(service)}
                      </h3>

                      <StatusBadge
                        status={getApprovalStatus(service.approvalStatus)}
                      />
                    </div>

                    <p className="mt-2 text-sm text-slate-400">
                      Technician: {getTechnicianName(service)}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {getCategory(service)} · Submitted{" "}
                      {formatSubmittedDate(service)}
                    </p>

                    <p className="mt-2 text-sm font-semibold text-indigo-400">
                      {formatPrice(service.price)}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="flex items-center gap-2 rounded-lg border border-[#293449] px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-[#293449]"
                  >
                    <Eye size={15} />
                    Details
                  </button>

                  {["Pending", "Unreviewed"].includes(
                    getApprovalStatus(service.approvalStatus)
                  ) && (
                    <>
                      <button
                        type="button"
                        disabled={updatingServiceId !== null}
                        aria-busy={updatingServiceId === service._id}
                        onClick={() => updateStatus(service._id, "approved")}
                        className="flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-500 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Check size={15} />
                        {updatingServiceId === service._id
                          ? "Saving..."
                          : "Approve"}
                      </button>

                      <button
                        type="button"
                        disabled={updatingServiceId !== null}
                        onClick={() => updateStatus(service._id, "rejected")}
                        className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <X size={15} />
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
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
                type="button"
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
                <p className="mt-1 font-semibold">
                  {getServiceTitle(selectedService)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Technician</p>
                  <p className="mt-1 text-sm">
                    {getTechnicianName(selectedService)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Category</p>
                  <p className="mt-1 text-sm">
                    {getCategory(selectedService)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="mt-1 break-all text-sm">
                    {selectedService.technicianEmail ||
                      selectedService.email ||
                      "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Service Price</p>
                  <p className="mt-1 text-sm font-semibold text-indigo-400">
                    {formatPrice(selectedService.price)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500">Description</p>
                <p className="mt-2 rounded-xl bg-[#101827] p-4 text-sm leading-6 text-slate-300">
                  {selectedService.description || "No description provided."}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Submitted: {formatSubmittedDate(selectedService)}
                </span>

                <StatusBadge
                  status={getApprovalStatus(selectedService.approvalStatus)}
                />
              </div>
            </div>

            {["Pending", "Unreviewed"].includes(
              getApprovalStatus(selectedService.approvalStatus)
            ) && (
              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  disabled={updatingServiceId !== null}
                  onClick={() =>
                    updateStatus(selectedService._id, "rejected")
                  }
                  className="rounded-xl bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Reject
                </button>

                <button
                  type="button"
                  disabled={updatingServiceId !== null}
                  aria-busy={updatingServiceId === selectedService._id}
                  onClick={() =>
                    updateStatus(selectedService._id, "approved")
                  }
                  className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-500 disabled:cursor-not-allowed disabled:opacity-50"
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
