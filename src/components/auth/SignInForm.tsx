"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";

type Errors = { email?: string; password?: string };

export default function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};

    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    if (!password) next.password = "Enter your password.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Prototype only: replace with real authentication later.
    router.push("/dashboard/customer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <Input
        label="Email"
        type="email"
        placeholder="name@example.com"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <Input
        label="Password"
        type="password"
        placeholder="Your password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <label className="flex items-center gap-2 text-[#94A3B8]">
          <input type="checkbox" className="h-4 w-4 accent-[#6366F1]" />
          Keep me signed in
        </label>
        <Link href="/sign-in" className="font-medium text-[#A5B4FC] hover:underline">
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        className="mt-1 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#6366F1] text-[15px] font-semibold text-[#F8FAFC] transition hover:brightness-110"
      >
        Sign in
      </button>

      <p className="text-center text-sm text-[#94A3B8]">
        New to FixMate?{" "}
        <Link href="/sign-up" className="font-semibold text-[#A5B4FC] hover:underline">
          Create an account
        </Link>
      </p>

      <p className="text-center text-xs text-[#94A3B8]">
        Prototype only. No account is checked and no data is sent.
      </p>
    </form>
  );
}