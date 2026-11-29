
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import { authClient, signIn } from "@/lib/auth-client";

type Errors = {
  email?: string;
  password?: string;
};

type SignInFormProps = {
  callbackURL?: string;
};

export default function SignInForm({ callbackURL }: SignInFormProps) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const next: Errors = {};

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      next.email = "Enter a valid email address.";
    }

    if (!password) {
      next.password = "Enter your password.";
    }

    setErrors(next);

    if (Object.keys(next).length > 0) return;

    setFormError(null);
    setSubmitting(true);

    try {
      // POST /api/auth/sign-in/email — better-auth route handler
      const { error } = await signIn.email({
        email,
        password,
        rememberMe: remember,
      });

      if (error) {
        setFormError(error.message || "Sign in failed. Please try again.");
        return;
      }

      // Redirect by the role verified by Better Auth, never hardcoded.
      const { data: session } = await authClient.getSession();
      const role = session?.user?.role;

      // Only same-site paths are accepted to prevent an open redirect.
      const safeCallback =
        callbackURL &&
        callbackURL.startsWith("/") &&
        !callbackURL.startsWith("//")
          ? callbackURL
          : null;

      if (role === "customer" && safeCallback) {
        router.push(safeCallback);
      } else if (role === "technician") {
        router.push("/dashboard/technician-dashboard");
      } else if (role === "admin") {
        router.push("/dashboard/admin-dashboard");
      } else {
        router.push("/dashboard/customer-dashboard");
      }

      router.refresh();
    } catch {
      setFormError("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 accent-[#6366F1]"
          />
          Keep me signed in
        </label>

        <Link
          href="/sign-in"
          className="font-medium text-[#A5B4FC] hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      {formError && (
        <p
          role="alert"
          className="rounded-[10px] border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 py-2 text-center text-xs text-[#EF4444]"
        >
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        className="mt-1 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#6366F1] text-[15px] font-semibold text-[#F8FAFC] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? "Signing in..." : "Sign in"}
      </button>

      <p className="text-center text-sm text-[#94A3B8]">
        New to FixMate?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-[#A5B4FC] hover:underline"
        >
          Create an account
        </Link>
      </p>

      <p className="text-center text-xs text-[#94A3B8]">
        Secured by FixMate Auth. Your credentials are verified, never stored
        in this browser.
      </p>
    </form>
  );
}
