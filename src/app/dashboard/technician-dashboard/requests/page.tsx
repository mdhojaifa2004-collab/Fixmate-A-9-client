
"use client";

import { useState } from "react";
import {
  Search,
  ClipboardList,
  MapPin,
  CalendarDays,
  Clock,
  Check,
  X,
  SlidersHorizontal,
} from "lucide-react";

type RequestStatus = "Pending" | "Accepted" | "Declined";

type ServiceRequest = {
  id: string;
  customer: string;
  service: string;
  location: string;
  date: string;
  price: number;
  time: string;
  status: RequestStatus;
};

const initialRequests: ServiceRequest[] = [
  {
    id: "REQ-1024",
    customer: "Rahim Ahmed",
    service: "AC Servicing",
    location: "Narsingdi",
    date: "Nov 25, 2026",
    price: 1500,
    time: "2 hours ago",
    status: "Pending",
  },
  {
    id: "REQ-1025",
    customer: "Karim Hasan",
    service: "Refrigerator Repair",
    location: "Dhaka",
    date: "Nov 26, 2026",
    price: 2000,
    time: "4 hours ago",
    status: "Pending",
  },
  {
    id: "REQ-1026",
    customer: "Sakib Khan",
    service: "Washing Machine Repair",
    location: "Narsingdi",
    date: "Nov 27, 2026",
    price: 1200,
    time: "Yesterday",
    status: "Pending",
  },
  {
    id: "REQ-1027",
    customer: "Mahmud Hasan",
    service: "Laptop Repair",
    location: "Dhaka",
    date: "Nov 28, 2026",
    price: 1800,
    time: "Yesterday",
    status: "Pending",
  },
];

function StatusBadge({ status }: { status: RequestStatus }) {
  const styles: Record<RequestStatus, string> = {
    Pending: "bg-amber-500/10 text-amber-400",
    Accepted: "bg-indigo-500/10 text-indigo-300",
    Declined: "bg-red-500/10 text-red-400",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

export default function TechnicianRequestsPage() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const handleStatusChange = (
    id: string,
    status: RequestStatus
  ) => {
    if (status === "Declined") {
      const confirmed = window.confirm(
        "Are you sure you want to decline this request?"
      );

      if (!confirmed) return;
    }

    setRequests((previous) =>
      previous.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );
  };

  const filteredRequests = requests.filter((request) => {
    const matchesSearch = [
      request.customer,
      request.service,
      request.id,
      request.location,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || request.status === filter;

    return matchesSearch && matchesFilter;
  });

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const acceptedCount = requests.filter(
    (request) => request.status === "Accepted"
  ).length;

  const declinedCount = requests.filter(
    (request) => request.status === "Declined"
  ).length;

  return (
    <div className="space-y-7">
      {/* Header */}
      <section>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Incoming Requests
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8]">
          Review customer repair requests and manage your service bookings.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: "Pending Requests",
            value: pendingCount,
            color: "text-amber-400",
          },
          {
            title: "Accepted Requests",
            value: acceptedCount,
            color: "text-indigo-400",
          },
          {
            title: "Declined Requests",
            value: declinedCount,
            color: "text-red-400",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5"
          >
            <p className="text-sm text-[#94A3B8]">{item.title}</p>
            <h2 className={`mt-3 text-3xl font-bold ${item.color}`}>
              {item.value}
            </h2>
          </div>
        ))}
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
            placeholder="Search customer, service or request ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#293449] bg-[#090F1D] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-[#64748B] focus:border-[#6366F1]"
          />
        </div>

        <div className="relative sm:w-52">
          <SlidersHorizontal
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full appearance-none rounded-xl border border-[#293449] bg-[#090F1D] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#6366F1]"
          >
            <option value="All">All Requests</option>
            <option value="Pending">Pending</option>
            <option value="Accepted">Accepted</option>
            <option value="Declined">Declined</option>
          </select>
        </div>
      </section>

      {/* Request List */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Customer Requests</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              {filteredRequests.length} requests found
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="rounded-2xl border border-[#293449] bg-[#151D2E] px-5 py-12 text-center">
              <ClipboardList
                size={38}
                className="mx-auto mb-3 text-[#64748B]"
              />
              <h3 className="font-semibold">No requests found</h3>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            filteredRequests.map((request) => (
              <div
                key={request.id}
                className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-[#A5B4FC]">
                      <ClipboardList size={23} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">
                          {request.service}
                        </h3>
                        <StatusBadge status={request.status} />
                      </div>

                      <p className="mt-1 text-sm text-[#94A3B8]">
                        {request.customer} · {request.id}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#94A3B8]">
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {request.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <CalendarDays size={14} />
                          {request.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {request.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#293449] pt-4 lg:border-0 lg:pt-0">
                    <div>
                      <p className="text-xs text-[#94A3B8]">
                        Estimated Price
                      </p>
                      <p className="mt-1 text-xl font-bold">
                        ৳{request.price.toLocaleString("en-BD")}
                      </p>
                    </div>

                    {request.status === "Pending" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            handleStatusChange(request.id, "Declined")
                          }
                          className="flex items-center gap-2 rounded-lg border border-red-500/30 px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10"
                        >
                          <X size={16} />
                          Decline
                        </button>

                        <button
                          onClick={() =>
                            handleStatusChange(request.id, "Accepted")
                          }
                          className="flex items-center gap-2 rounded-lg bg-[#6366F1] px-3 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
                        >
                          <Check size={16} />
                          Accept
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-[#94A3B8]">
                        Request already reviewed
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
