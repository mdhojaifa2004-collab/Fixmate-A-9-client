"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import AdminDashboardPage from '../../app/dashboard/admin-dashboard/page';


type Role = "customer" | "technician";
type Errors = { name?: string; email?: string; password?: string; confirm?: string };

const ROLES: { id: Role; label: string; hint: string }[] = [
  { id: "customer", label: "Book repairs", hint: "Customar" },
  { id: "technician", label: "Offer repairs", hint: "Technician" },
];

export default function SignUpForm() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};

    if (name.trim().length < 2) next.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Use at least 8 characters.";
    if (confirm !== password) next.confirm = "Passwords do not match.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Prototype only: replace with real registration later.
    router.push(role === "technician" ? "/dashboard/technician-dashboard" : "/dashboard/customer-dashboard");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <fieldset className="grid gap-1.5">
        <legend className="mb-1.5 text-sm font-medium text-[#F8FAFC]">I want to</legend>
        <div className="grid grid-cols-2 gap-2">
          {ROLES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id)}
              aria-pressed={role === r.id}
              className={`rounded-[10px] border p-3 text-left transition-colors ${
                role === r.id
                  ? "border-[#6366F1] bg-[#6366F1]/15"
                  : "border-[#293449] hover:border-[#A5B4FC]"
              }`}
            >
              <span className="block text-sm font-semibold text-[#F8FAFC]">{r.label}</span>
              <span className="block text-xs text-[#94A3B8]">{r.hint}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <Input
        label="Full name"
        placeholder="Enter your full name"
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />
      <Input
        label="Email"
        type="email"
        placeholder="email@example.com"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <Input
        label="Password"
        type="password"
        placeholder="At least 8 characters"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
      />
      <Input
        label="Confirm password"
        type="password"
        placeholder="Repeat your password"
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        error={errors.confirm}
      />

      <button
        type="submit"
        className="mt-1 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#6366F1] text-[15px] font-semibold text-[#F8FAFC] transition hover:brightness-110"
      >
        Create account
      </button>

      <p className="text-center text-sm text-[#94A3B8]">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-semibold text-[#A5B4FC] hover:underline">
          Sign in
        </Link>
      </p>

      <p className="text-center text-xs text-[#94A3B8]">
        Prototype only. No account is created and no data is sent.
      </p>
    </form>
  );
}