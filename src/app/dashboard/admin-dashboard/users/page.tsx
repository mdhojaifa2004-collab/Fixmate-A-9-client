
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  MoreVertical,
  Mail,
  Phone,
  Filter,
} from "lucide-react";

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "Customer" | "Technician" | "Admin";
  status: "Active" | "Suspended";
  joined: string;
};

const initialUsers: User[] = [
  {
    id: 1,
    name: "Rahim Uddin",
    email: "rahim@example.com",
    phone: "+880 1712-345678",
    role: "Technician",
    status: "Active",
    joined: "Nov 12, 2026",
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    phone: "+880 1812-456789",
    role: "Customer",
    status: "Active",
    joined: "Nov 14, 2026",
  },
  {
    id: 3,
    name: "Imran Khan",
    email: "imran@example.com",
    phone: "+880 1912-567890",
    role: "Technician",
    status: "Suspended",
    joined: "Nov 15, 2026",
  },
  {
    id: 4,
    name: "Sadia Akter",
    email: "sadia@example.com",
    phone: "+880 1612-678901",
    role: "Customer",
    status: "Active",
    joined: "Nov 17, 2026",
  },
  {
    id: 5,
    name: "Hasan Mahmud",
    email: "hasan@example.com",
    phone: "+880 1512-789012",
    role: "Admin",
    status: "Active",
    joined: "Nov 18, 2026",
  },
];

function StatusBadge({ status }: { status: User["status"] }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        status === "Active"
          ? "bg-green-500/10 text-green-400"
          : "bg-red-500/10 text-red-400"
      }`}
    >
      {status}
    </span>
  );
}

function RoleBadge({ role }: { role: User["role"] }) {
  const styles = {
    Customer: "bg-indigo-500/10 text-indigo-400",
    Technician: "bg-purple-500/10 text-purple-400",
    Admin: "bg-amber-500/10 text-amber-400",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[role]}`}>
      {role}
    </span>
  );
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.phone.includes(search);

      const matchesRole =
        roleFilter === "All" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const activeUsers = users.filter((user) => user.status === "Active").length;
  const suspendedUsers = users.filter(
    (user) => user.status === "Suspended"
  ).length;

  const technicians = users.filter(
    (user) => user.role === "Technician"
  ).length;

  const toggleStatus = (id: number) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active" ? "Suspended" : "Active",
            }
          : user
      )
    );

    setSelectedUser(null);
  };

  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      color: "bg-indigo-500/10 text-indigo-400",
    },
    {
      title: "Active Users",
      value: activeUsers,
      icon: UserCheck,
      color: "bg-green-500/10 text-green-400",
    },
    {
      title: "Suspended Users",
      value: suspendedUsers,
      icon: UserX,
      color: "bg-red-500/10 text-red-400",
    },
    {
      title: "Technicians",
      value: technicians,
      icon: ShieldCheck,
      color: "bg-purple-500/10 text-purple-400",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold">User Management</h2>
        <p className="mt-2 text-sm text-slate-400">
          Manage customers, technicians and administrator accounts.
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

      {/* Users Table */}
      <section className="overflow-hidden rounded-2xl border border-[#253044] bg-[#151e30]">
        {/* Header */}
        <div className="border-b border-[#253044] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">All Users</h2>
              <p className="mt-1 text-sm text-slate-400">
                {filteredUsers.length} users found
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
                placeholder="Search name, email or phone..."
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="All">All Roles</option>
              <option value="Customer">Customer</option>
              <option value="Technician">Technician</option>
              <option value="Admin">Admin</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-[#293449] bg-[#101827] px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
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
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#253044]">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="transition hover:bg-[#1c2940]/50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600/20 font-bold text-indigo-400">
                        {user.name.charAt(0)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold">{user.name}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          ID: FM-{String(user.id).padStart(4, "0")}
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
                      <p className="flex items-center gap-2 text-xs text-slate-400">
                        <Phone size={13} className="text-slate-500" />
                        {user.phone}
                      </p>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <RoleBadge role={user.role} />
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-400">
                    {user.joined}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={user.status} />
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setSelectedUser(user)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-[#293449] hover:text-white"
                      aria-label={`Manage ${user.name}`}
                    >
                      <MoreVertical size={19} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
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
      </section>

      {/* User Action Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#293449] bg-[#151e30] p-6 shadow-2xl">
            <h3 className="text-lg font-bold">Manage User</h3>

            <p className="mt-2 text-sm text-slate-400">
              Are you sure you want to change the account status of{" "}
              <span className="font-semibold text-white">
                {selectedUser.name}
              </span>
              ?
            </p>

            <div className="mt-5 rounded-xl bg-[#101827] p-4">
              <p className="text-sm font-semibold">{selectedUser.name}</p>
              <p className="mt-1 text-xs text-slate-400">
                {selectedUser.email}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <RoleBadge role={selectedUser.role} />
                <StatusBadge status={selectedUser.status} />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-xl border border-[#293449] px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-[#101827]"
              >
                Cancel
              </button>

              <button
                onClick={() => toggleStatus(selectedUser.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white ${
                  selectedUser.status === "Active"
                    ? "bg-red-600 hover:bg-red-500"
                    : "bg-green-600 hover:bg-green-500"
                }`}
              >
                {selectedUser.status === "Active"
                  ? "Suspend User"
                  : "Activate User"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
