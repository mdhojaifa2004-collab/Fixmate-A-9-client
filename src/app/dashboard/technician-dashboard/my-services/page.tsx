"use client";

import { useEffect, useState } from "react";
import { apiDelete, apiGet, apiPatch, apiPost } from "@/lib/api";
import { toast } from "sonner";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Wrench,
  X,
  Check,
  SlidersHorizontal,
  RefreshCw,
} from "lucide-react";

type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  bookings: number;
  status: "Approved" | "In review" | "Rejected";
};

type ApiService = {
  _id?: string;
  id?: string;
  title?: string;
  name?: string;
  category?: string | null;
  cat?: string | null;
  description?: string | null;
  basePrice?: number;
  price?: number;
  approvalStatus?: string;
  bookings?: number;
};

type ServicesResponse = {
  success: boolean;
  services?: ApiService[];
  items?: ApiService[];
  message?: string;
};

type CreateServiceResponse = {
  success: boolean;
  message?: string;
  service: ApiService;
};

const emptyForm = {
  name: "",
  category: "",
  description: "",
  price: "",
};

function getStatus(status?: string): Service["status"] {
  if (status === "approved") return "Approved";
  if (status === "rejected") return "Rejected";
  return "In review";
}

function StatusBadge({ status }: { status: Service["status"] }) {
  const styles = {
    Approved: "bg-green-500/10 text-green-400",
    "In review": "bg-amber-500/10 text-amber-400",
    Rejected: "bg-red-500/10 text-red-400",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

function mapService(item: ApiService): Service {
  return {
    id: String(item._id ?? item.id ?? ""),
    name: item.title ?? item.name ?? "Untitled Service",
    category: item.category ?? item.cat ?? "",
    description: item.description ?? "",
    price: Number(item.basePrice ?? item.price ?? 0),
    bookings: Number(item.bookings ?? 0),
    status: getStatus(item.approvalStatus),
  };
}

export default function MyServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // Load technician services from MongoDB
  const loadServices = async () => {
    setLoading(true);
    setLoadError("");

    try {
      const result = await apiGet<ServicesResponse>(
        "/api/technician/services"
      );

      if (!result.success) {
        throw new Error(result.message || "Failed to load services.");
      }

      setServices(
        (result.services ?? result.items ?? []).map(mapService)
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not load services.";

      setLoadError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (service: Service) => {
    setEditingId(service.id);
    setFormData({
      name: service.name,
      category: service.category,
      description: service.description,
      price: String(service.price),
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const price = Number(formData.price);

    if (!formData.name.trim()) {
      toast.error("Please enter a service name.");
      return;
    }

    if (!formData.category.trim()) {
      toast.error("Please select a category.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      toast.error("Please enter a valid USD price.");
      return;
    }

    setSubmitting(true);

    try {
      if (editingId !== null) {
        const result = await apiPatch<CreateServiceResponse>(
          `/api/technician/services/${encodeURIComponent(editingId)}`,
          {
            title: formData.name.trim(),
            category: formData.category,
            ...(formData.description.trim()
              ? { description: formData.description.trim() }
              : {}),
            price,
          }
        );

        if (!result.success) {
          throw new Error(result.message || "Service update failed.");
        }

        await loadServices();

        toast.success(
          "Service updated. It is now waiting for admin approval."
        );

        setModalOpen(false);
        setFormData(emptyForm);
        setEditingId(null);
        return;
      }

      const result = await apiPost<CreateServiceResponse>(
        "/api/services",
        {
          name: formData.name.trim(),
          category: formData.category,
          description: formData.description.trim(),
          price,
        }
      );

      if (!result.success || !result.service) {
        throw new Error(result.message || "Service creation failed.");
      }

      await loadServices();

      toast.success("Service submitted successfully for admin approval!");

      setModalOpen(false);
      setFormData(emptyForm);
      setEditingId(null);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (
      !window.confirm(
        "Delete this service? This cannot be undone."
      )
    ) {
      return;
    }

    try {
      await apiDelete(
        `/api/technician/services/${encodeURIComponent(id)}`
      );

      setServices((previous) =>
        previous.filter((service) => service.id !== id)
      );

      toast.success("Service deleted successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not delete this service."
      );
    }
  };

  const filteredServices = services.filter((service) => {
    const matchesSearch = [
      service.name,
      service.category,
      service.description,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || service.status === filter;

    return matchesSearch && matchesFilter;
  });

  const approvedCount = services.filter(
    (service) => service.status === "Approved"
  ).length;

  const reviewCount = services.filter(
    (service) => service.status === "In review"
  ).length;

  const formatUsd = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">My Services</h1>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Add, edit and manage your repair service listings.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={loadServices}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#293449] px-4 py-3 text-sm text-white hover:bg-[#293449] disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            <Plus size={19} />
            Add New Service
          </button>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5">
          <p className="text-sm text-[#94A3B8]">Total Services</p>
          <h2 className="mt-3 text-3xl font-bold">{services.length}</h2>
        </div>

        <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5">
          <p className="text-sm text-[#94A3B8]">Approved Services</p>
          <h2 className="mt-3 text-3xl font-bold text-green-400">
            {approvedCount}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5">
          <p className="text-sm text-[#94A3B8]">Under Review</p>
          <h2 className="mt-3 text-3xl font-bold text-amber-400">
            {reviewCount}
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
            placeholder="Search your services..."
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
            className="w-full rounded-xl border border-[#293449] bg-[#090F1D] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#6366F1]"
          >
            <option value="All">All Services</option>
            <option value="Approved">Approved</option>
            <option value="In review">In review</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </section>

      {/* Service List */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-semibold">Your Service Listings</h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            {filteredServices.length} services found
          </p>
        </div>

        {loadError && (
          <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {loadError}
            <button
              onClick={loadServices}
              className="ml-2 underline"
            >
              Try again
            </button>
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="bg-[#090F1D] text-xs uppercase text-[#94A3B8]">
                <tr>
                  <th className="px-5 py-4">Service</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Bookings</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#293449]">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-[#94A3B8]">
                      Loading your services...
                    </td>
                  </tr>
                ) : (
                  <>
                    {filteredServices.map((service) => (
                      <tr key={service.id}>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-[#A5B4FC]">
                              <Wrench size={19} />
                            </div>

                            <div>
                              <p className="font-medium text-white">
                                {service.name}
                              </p>
                              <p className="mt-1 max-w-[200px] truncate text-xs text-[#94A3B8]">
                                {service.description}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-[#94A3B8]">
                          {service.category}
                        </td>

                        <td className="px-5 py-4 font-medium">
                          {formatUsd(service.price)}
                        </td>

                        <td className="px-5 py-4">{service.bookings}</td>

                        <td className="px-5 py-4">
                          <StatusBadge status={service.status} />
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => openEditModal(service)}
                              className="rounded-lg border border-[#293449] p-2 text-[#A5B4FC] transition hover:bg-indigo-500/10"
                              aria-label="Edit service"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              onClick={() => handleDelete(service.id)}
                              className="rounded-lg border border-[#293449] p-2 text-red-400 transition hover:bg-red-500/10"
                              aria-label="Delete service"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredServices.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-5 py-12 text-center">
                          <Wrench
                            size={35}
                            className="mx-auto mb-3 text-[#64748B]"
                          />
                          <p className="font-medium">No services found</p>
                          <p className="mt-1 text-sm text-[#94A3B8]">
                            Try another search or add a new service.
                          </p>
                        </td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl border border-[#293449] bg-[#151D2E] p-5 shadow-2xl sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {editingId !== null ? "Edit Service" : "Add New Service"}
                </h2>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  Enter your repair service information.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-[#94A3B8] hover:bg-[#293449] hover:text-white"
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Service Name
                </label>
                <input
                  required
                  type="text"
                  minLength={3}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter service name"
                  className="w-full rounded-xl border border-[#293449] bg-[#090F1D] px-4 py-3 text-sm text-white outline-none placeholder:text-[#64748B] focus:border-[#6366F1]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Category
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#293449] bg-[#090F1D] px-4 py-3 text-sm text-white outline-none focus:border-[#6366F1]"
                >
                  <option value="">Select Category</option>
                  <option value="Air Conditioning">Air Conditioning</option>
                  <option value="Home Appliance">Home Appliance</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  required
                  minLength={20}
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  placeholder="Describe the repair service you provide..."
                  className="w-full resize-none rounded-xl border border-[#293449] bg-[#090F1D] px-4 py-3 text-sm text-white outline-none placeholder:text-[#64748B] focus:border-[#6366F1]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Service Price (USD)
                </label>
                <input
                  required
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  placeholder="Enter service price"
                  className="w-full rounded-xl border border-[#293449] bg-[#090F1D] px-4 py-3 text-sm text-white outline-none placeholder:text-[#64748B] focus:border-[#6366F1]"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#293449] px-5 py-3 text-sm font-medium text-[#94A3B8] hover:bg-[#293449]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Check size={17} />
                  {submitting
                    ? "Saving..."
                    : editingId !== null
                      ? "Save Changes"
                      : "Add Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}