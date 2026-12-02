
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  MoreVertical,
  Mail,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import { apiGet, apiPatch, getApiErrorMessage } from "@/lib/api";

type ApiRole = "customer" | "technician" | "admin";

type User = {
  id: string;
  name: string;
  email: string;
  role: ApiRole | null;
  emailVerified: boolean;
  createdAt: string | null;
  updatedAt: string | null;
};

type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
};

type UsersResponse = {
  success: boolean;
  users: User[];
  pagination: Pagination;
};

type RoleUpdateResponse = {
  success: boolean;
  message?: string;
  user: User;
};

type RoleFilter = "all" | ApiRole;
type VerificationFilter = "all" | "verified" | "unverified";

const PAGE_SIZE = 10;

const ROLE_LABELS: Record<ApiRole, string> = {
  customer: "Customer",
  technician: "Technician",
  admin: "Admin",
};

function roleLabel(role: ApiRole | null): string {
  return role ? ROLE_LABELS[role] : "Unknown";
}

function formatDate(value: string | null): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function VerificationBadge({ verified }: { verified: boolean }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        verified
          ? "bg-green-500/10 text-green-400"
          : "bg-amber-500/10 text-amber-400"
      }`}
    >
      {verified ? "Verified" : "Unverified"}
    </span>
  );
}

function RoleBadge({ role }: { role: ApiRole | null }) {
  const styles: Record<ApiRole, string> = {
    customer: "bg-indigo-500/10 text-indigo-400",
    technician: "bg-purple-500/10 text-purple-400",
    admin: "bg-amber-500/10 text-amber-400",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        role ? styles[role] : "bg-slate-500/10 text-slate-400"
      }`}
    >
      {roleLabel(role)}
    </span>
  );
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [verificationFilter, setVerificationFilter] =
    useState<VerificationFilter>("all");

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<ApiRole>("customer");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Load users from the backend.
  useEffect(() => {
    let cancelled = false;

    const loadUsers = async () => {
      try {
        const result = await apiGet<UsersResponse>(
          `/api/admin/users?page=${page}&limit=${PAGE_SIZE}`
        );

        if (cancelled) return;

        if (!result.success || !Array.isArray(result.users)) {
          throw new Error("Invalid users API response.");
        }

        setUsers(result.users);
        setPagination(result.pagination ?? null);
        setLoadError(null);
      } catch (error) {
        if (cancelled) return;

        const message = getApiErrorMessage(
          error,
          "Could not load users. Please try again."
        );

        setUsers([]);
        setPagination(null);
        setLoadError(message);
        toast.error(message);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadUsers();

    return () => {
      cancelled = true;
    };
  }, [page, reloadKey]);

  // Search and filter users on the current page.
  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        !term ||
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term);

      const matchesRole = roleFilter === "all" || user.role === roleFilter;

      const matchesVerification =
        verificationFilter === "all" ||
        (verificationFilter === "verified"
          ? user.emailVerified
          : !user.emailVerified);

      return matchesSearch && matchesRole && matchesVerification;
    });
  }, [users, search, roleFilter, verificationFilter]);

  const totalUsers = pagination?.total ?? users.length;
  const verifiedUsers = users.filter((user) => user.emailVerified).length;
  const unverifiedUsers = users.length - verifiedUsers;
  const technicians = users.filter(
    (user) => user.role === "technician"
  ).length;

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: Users,
      color: "bg-indigo-500/10 text-indigo-400",
    },
    {
      title: "Verified on page",
      value: verifiedUsers,
      icon: UserCheck,
      color: "bg-green-500/10 text-green-400",
    },
    {
      title: "Unverified on page",
      value: unverifiedUsers,
      icon: UserX,
      color: "bg-amber-500/10 text-amber-400",
    },
    {
      title: "Technicians on page",
      value: technicians,
      icon: ShieldCheck,
      color: "bg-purple-500/10 text-purple-400",
    },
  ];

  const goToPage = (nextPage: number) => {
    if (isLoading || nextPage === page || nextPage < 1) return;

    setIsLoading(true);
    setPage(nextPage);
  };

  const retryLoad = () => {
    setIsLoading(true);
    setLoadError(null);
    setReloadKey((key) => key + 1);
  };

  const openUser = (user: User) => {
    setSelectedUser(user);
    setSelectedRole(user.role ?? "customer");
    setSaveError(null);
  };

  const closeUser = () => {
    if (isSaving) return;

    setSelectedUser(null);
    setSaveError(null);
  };

  // Update the selected user's role.
  const saveRole = async () => {
    if (!selectedUser || isSaving) return;

    if (selectedRole === selectedUser.role) return;

    setIsSaving(true);
    setSaveError(null);

    try {
      const result = await apiPatch<RoleUpdateResponse>(
        `/api/admin/users/${encodeURIComponent(selectedUser.id)}/role`,
        { role: selectedRole }
      );

      if (!result.success || !result.user) {
        throw new Error(result.message || "Could not update the user role.");
      }

      const updatedUser = result.user;

      setUsers((previous) =>
        previous.map((user) =>
          user.id === updatedUser.id ? updatedUser : user
        )
      );

      // Show success only after the backend confirms the role update.
      toast.success(
        `${updatedUser.name || updatedUser.email} is now ${roleLabel(
          updatedUser.role
        )}.`
      );

      setSelectedUser(null);
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Could not update the user role."
      );

      setSaveError(message);
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  const start =
    pagination && users.length > 0
      ? (pagination.page - 1) * pagination.limit + 1
      : 0;

  const end =
    pagination && users.length > 0 ? start + users.length - 1 : 0;

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold">User Management</h2>
        <p className="mt-2 text-sm text-slate-400">
          Manage customers, technicians and administrator accounts.
        </p>
      </div>

      {/* Load Error */}
      {loadError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          <span>{loadError}</span>

          <button
            type="button"
            onClick={retryLoad}
            className="rounded-lg border border-red-500/40 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-500/10"
          >
            Retry
          </button>
        </div>
      )}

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

      {/* Users Table */}
      <section className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
        {/* Header */}
        <div className="border-b border-[#253044] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">All Users</h2>
              <p className="mt-1 text-sm text-slate-400">
                {filteredUsers.length} of {users.length} users on this page
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Filter size={17} />
              Filters
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative md:col-span-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or email..."
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as RoleFilter)}
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="all">All Roles</option>
              <option value="customer">Customer</option>
              <option value="technician">Technician</option>
              <option value="admin">Admin</option>
            </select>

            <select
              value={verificationFilter}
              onChange={(e) =>
                setVerificationFilter(e.target.value as VerificationFilter)
              }
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="all">All Verification</option>
              <option value="verified">Verified</option>
              <option value="unverified">Unverified</option>
            </select>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-[#101827] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4">Verification</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#253044]">
              {isLoading && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-slate-400"
                  >
                    Loading users...
                  </td>
                </tr>
              )}

              {!isLoading &&
                filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="transition hover:bg-[#1c2940]/50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600/20 font-bold text-indigo-400">
                          {(user.name || user.email)
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <p className="text-sm font-semibold">
                            {user.name || "Unnamed user"}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            ID: {user.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <p className="flex items-center gap-2 text-xs text-slate-300">
                          <Mail size={13} className="text-slate-500" />
                          {user.email}
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <RoleBadge role={user.role} />
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-400">
                      {formatDate(user.createdAt)}
                    </td>

                    <td className="px-6 py-4">
                      <VerificationBadge verified={user.emailVerified} />
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => openUser(user)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-[#293449] hover:text-white"
                        aria-label={`Manage ${user.name || user.email}`}
                      >
                        <MoreVertical size={19} />
                      </button>
                    </td>
                  </tr>
                ))}

              {!isLoading && !loadError && filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-slate-400"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#253044] px-5 py-4 sm:px-6">
            <p className="text-sm text-slate-400">
              Showing {start}–{end} of {pagination.total}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToPage(page - 1)}
                disabled={page <= 1 || isLoading}
                className="inline-flex items-center gap-1 rounded-xl border border-[#293449] px-3 py-2 text-sm font-semibold text-slate-300 transition hover:bg-[#101827] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <span className="px-2 text-sm text-slate-400">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                onClick={() => goToPage(page + 1)}
                disabled={!pagination.hasMore || isLoading}
                className="inline-flex items-center gap-1 rounded-xl border border-[#293449] px-3 py-2 text-sm font-semibold text-slate-300 transition hover:bg-[#101827] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* User Action Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#293449] bg-[#151e30] p-6 shadow-2xl">
            <h3 className="text-lg font-bold">Manage User</h3>

            <p className="mt-2 text-sm text-slate-400">
              Update the role for{" "}
              <span className="font-semibold text-white">
                {selectedUser.name || selectedUser.email}
              </span>
              .
            </p>

            <div className="mt-5 rounded-xl bg-[#101827] p-4">
              <p className="text-sm font-semibold">
                {selectedUser.name || "Unnamed user"}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                {selectedUser.email}
              </p>

              <div className="mt-3 flex items-center justify-between">
                <RoleBadge role={selectedUser.role} />
                <VerificationBadge verified={selectedUser.emailVerified} />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="user-role"
                className="text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                Role
              </label>

              <select
                id="user-role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as ApiRole)}
                disabled={isSaving}
                className="mt-2 w-full rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <option value="customer">Customer</option>
                <option value="technician">Technician</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {saveError && (
              <p role="alert" className="mt-3 text-sm text-red-400">
                {saveError}
              </p>
            )}

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={closeUser}
                disabled={isSaving}
                className="rounded-xl border border-[#293449] px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-[#101827] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveRole}
                disabled={
                  isSaving ||
                  !selectedUser ||
                  selectedRole === selectedUser.role
                }
                className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? "Saving..." : "Save Role"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
