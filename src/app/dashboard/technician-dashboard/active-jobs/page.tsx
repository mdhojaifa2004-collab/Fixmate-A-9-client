
"use client";

import { useState } from "react";
import {
  Search,
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Clock,
  CheckCircle2,
  Wrench,
  ClipboardList,
} from "lucide-react";

type JobStatus = "On the way" | "In repair" | "Completed";

type Job = {
  id: string;
  customer: string;
  service: string;
  location: string;
  date: string;
  price: number;
  status: JobStatus;
  progress: number;
};

const initialJobs: Job[] = [
  {
    id: "JOB-1001",
    customer: "Mahmud Hasan",
    service: "AC Installation",
    location: "Narsingdi",
    date: "Nov 24, 2026",
    price: 2500,
    status: "On the way",
    progress: 35,
  },
  {
    id: "JOB-1002",
    customer: "Tanvir Ahmed",
    service: "Laptop Repair",
    location: "Dhaka",
    date: "Nov 25, 2026",
    price: 1800,
    status: "In repair",
    progress: 70,
  },
  {
    id: "JOB-1003",
    customer: "Rahim Ahmed",
    service: "Refrigerator Repair",
    location: "Narsingdi",
    date: "Nov 26, 2026",
    price: 2000,
    status: "On the way",
    progress: 35,
  },
];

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
  const [jobs, setJobs] = useState(initialJobs);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const updateJobStatus = (id: string) => {
    setJobs((previous) =>
      previous.map((job) => {
        if (job.id !== id) return job;

        if (job.status === "On the way") {
          return {
            ...job,
            status: "In repair",
            progress: 70,
          };
        }

        if (job.status === "In repair") {
          return {
            ...job,
            status: "Completed",
            progress: 100,
          };
        }

        return job;
      })
    );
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
          {filteredJobs.length === 0 ? (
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
                  <button
                    onClick={() => updateJobStatus(job.id)}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    <CheckCircle2 size={17} />
                    {job.status === "On the way"
                      ? "Start Repair"
                      : "Mark as Completed"}
                  </button>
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
