
"use client";

import { useEffect, useState } from "react";
import {
  Search,
  MapPin,
  CalendarDays,
  Clock,
  CheckCircle2,
  Wrench,
  ClipboardList,
} from "lucide-react";
import { apiGet, apiPatch, getApiErrorMessage } from "@/lib/api";
import { toast } from "sonner";


type JobStatus = "On the way" | "In repair" | "Completed";

type Job = {
  id: string;
  remoteId: string;
  customer: string;
  service: string;
  location: string;
  date: string;
  price: number;
  status: JobStatus;
  progress: number;
};

type ApiBooking = {
  _id: string;
  serviceTitle?: string;
  customerName?: string;
  address?: string;
  preferredDate?: string;
  day?: string;
  finalAmount?: number;
  basePrice?: number;
  price?: number;
  status?: string;
};

function formatBookingDate(value?: string): string {
  if (!value) return "Date not set";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function toJob(booking: ApiBooking): Job {
  const status = (booking.status || "").toLowerCase().replace(/-/g, "_");

  return {
    id: `JOB-${booking._id.slice(-6).toUpperCase()}`,
    remoteId: booking._id,
    customer: booking.customerName || "Customer",
    service: booking.serviceTitle || "Repair service",
    location: booking.address || "Address not provided",
    date: formatBookingDate(booking.preferredDate || booking.day),
    price: Number(booking.finalAmount ?? booking.basePrice ?? booking.price ?? 0),
    status:
      status === "completed"
        ? "Completed"
        : status === "in_progress"
          ? "In repair"
          : "On the way",
    progress: status === "completed" ? 100 : status === "in_progress" ? 70 : 35,
  };
}

function StatusBadge({ status }: { status: JobStatus }) {
  const styles: Record<JobStatus, string> = {
    "On the way": "bg-indigo-500/10 text-indigo-300",
    "In repair": "bg-amber-500/10 text-amber-400",
    Completed: "bg-green-500/10 text-green-400",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

export default function ActiveJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState<string | null>(null);
  const [finalAmounts, setFinalAmounts] = useState<Record<string, string>>(
    {}
  );

  useEffect(() => {
    let cancelled = false;

    const loadJobs = async () => {
      try {
        const data = await apiGet<{ success: boolean; items?: ApiBooking[] }>(
          "/api/bookings/technician"
        );

        if (cancelled) return;

        const visible = (data.items || []).filter((booking) => {
          const status = (booking.status || "").toLowerCase().replace(/-/g, "_");
          return ["accepted", "in_progress", "completed"].includes(status);
        });

        setJobs(visible.map(toJob));
      } catch (err) {
        if (cancelled) return;

        const message = getApiErrorMessage(err, "Could not load your active jobs.");
        setError(message);
        toast.error(message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadJobs();

    return () => {
      cancelled = true;
    };
  }, []);

  const updateJobStatus = async (id: string) => {
    if (actionId) return;

    const job = jobs.find((item) => item.id === id);

    if (!job?.remoteId) return;

    const nextStatus =
      job.status === "On the way"
        ? "in_progress"
        : job.status === "In repair"
          ? "completed"
          : null;

    if (!nextStatus) return;

    // Completing a job requires the final price the customer will pay.
    let finalAmount: number | undefined;

    if (nextStatus === "completed") {
      const rawAmount =
        finalAmounts[id]?.trim() || String(job.price);
      finalAmount = Number(rawAmount);

      if (!Number.isFinite(finalAmount) || finalAmount <= 0) {
        const message = "Please enter a valid final amount.";
        setError(message);
        toast.error(message);
        return;
      }
    }

    try {
      setActionId(id);
      setError("");

      await apiPatch(
        `/api/bookings/${encodeURIComponent(job.remoteId)}/status`,
        nextStatus === "completed"
          ? { status: nextStatus, finalAmount }
          : { status: nextStatus }
      );

      toast.success(
        nextStatus === "in_progress"
          ? "Repair started successfully!"
          : "Job marked as completed successfully!"
      );

      setJobs((previous) =>
        previous.map((item) => {
          if (item.id !== id) return item;

          return nextStatus === "in_progress"
            ? { ...item, status: "In repair", progress: 70 }
            : { ...item, status: "Completed", progress: 100 };
        })
      );
    } catch (err) {
      const message = getApiErrorMessage(
        err,
        "Could not update this job status."
      );

      setError(message);
      toast.error(message);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = [
      job.id,
      job.customer,
      job.service,
      job.location,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || job.status === filter;

    return matchesSearch && matchesFilter;
  });

  const activeCount = jobs.filter(
    (job) => job.status !== "Completed"
  ).length;

  const completedCount = jobs.filter(
    (job) => job.status === "Completed"
  ).length;



  return (
    <div className="space-y-7">
      {/* Header */}
      <section>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Active Jobs
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8]">
          Track your accepted repair jobs and update their progress.
        </p>
      </section>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
        >
          {error}
        </div>
      )}

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5">
          <p className="text-sm text-[#94A3B8]">Total Jobs</p>
          <h2 className="mt-3 text-3xl font-bold">{jobs.length}</h2>
        </div>

        <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5">
          <p className="text-sm text-[#94A3B8]">Active Jobs</p>
          <h2 className="mt-3 text-3xl font-bold text-amber-400">
            {activeCount}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5">
          <p className="text-sm text-[#94A3B8]">Completed Jobs</p>
          <h2 className="mt-3 text-3xl font-bold text-green-400">
            {completedCount}
          </h2>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="flex flex-col gap-4 rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by job ID, customer or service..."
            className="w-full rounded-xl border border-[#293449] bg-[#090F1D] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-[#64748B] focus:border-[#6366F1]"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-[#293449] bg-[#090F1D] px-4 py-3 text-sm text-white outline-none focus:border-[#6366F1] sm:w-52"
        >
          <option value="All">All Jobs</option>
          <option value="On the way">On the way</option>
          <option value="In repair">In repair</option>
          <option value="Completed">Completed</option>
        </select>
      </section>

      {/* Jobs List */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-semibold">Your Repair Jobs</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            {filteredJobs.length} jobs found
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {loading ? (
            <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-10 text-center text-sm text-[#94A3B8] xl:col-span-2">
              Loading your active jobs...
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-10 text-center xl:col-span-2">
              <ClipboardList
                size={38}
                className="mx-auto mb-3 text-[#64748B]"
              />
              <h3 className="font-semibold">No jobs found</h3>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-[#A5B4FC]">
                      <Wrench size={23} />
                    </div>

                    <div>
                      <p className="text-xs text-[#94A3B8]">{job.id}</p>
                      <h3 className="mt-1 font-semibold">{job.service}</h3>
                      <p className="mt-1 text-sm text-[#94A3B8]">
                        {job.customer}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={job.status} />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-[#94A3B8]">
                  <span className="flex items-center gap-2">
                    <MapPin size={15} />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <CalendarDays size={15} />
                    {job.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={15} />
                    Scheduled Job
                  </span>
                  <span className="font-semibold text-white">
                    $
                    {job.price.toLocaleString("en-BD")}
                  </span>
                </div>




                {/* Progress */}
                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-[#94A3B8]">Job Progress</span>
                    <span className="font-medium text-[#A5B4FC]">
                      {job.progress}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#293449]">
                    <div
                      className="h-full rounded-full bg-[#6366F1] transition-all duration-500"
                      style={{ width: `${job.progress}%` }}
                    />
                  </div>

                  <div className="mt-3 flex justify-between text-[10px] text-[#64748B]">
                    <span>Accepted</span>
                    <span>In Repair</span>
                    <span>Completed</span>
                  </div>
                </div>

                {/* Update Status */}
                {job.status !== "Completed" ? (
                  <>
                    {job.status === "In repair" ? (
                      <div className="mt-5">
                        <label
                          htmlFor={`final-amount-${job.id}`}
                          className="mb-2 block text-xs font-medium text-[#94A3B8]"
                        >
                          Final amount (USD)
                        </label>
                        <input
                          id={`final-amount-${job.id}`}
                          type="number"
                          min="0"
                          step="0.01"
                          inputMode="decimal"
                          value={finalAmounts[job.id] ?? ""}
                          onChange={(event) =>
                            setFinalAmounts((previous) => ({
                              ...previous,
                              [job.id]: event.target.value,
                            }))
                          }
                          placeholder={String(job.price)}
                          className="w-full rounded-xl border border-[#293449] bg-[#090F1D] px-4 py-2.5 text-sm text-[#F8FAFC] outline-none transition focus:border-[#6366F1]"
                        />
                      </div>
                    ) : null}

                    <button
                      onClick={() => updateJobStatus(job.id)}
                      disabled={actionId !== null}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <CheckCircle2 size={17} />
                      {actionId === job.id
                        ? "Updating..."
                        : job.status === "On the way"
                          ? "Start Repair"
                          : "Mark as Completed"}
                    </button>
                  </>
                ) : (
                  <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-green-500/20 bg-green-500/10 py-3 text-sm font-medium text-green-400">
                    <CheckCircle2 size={17} />
                    Job Completed
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
