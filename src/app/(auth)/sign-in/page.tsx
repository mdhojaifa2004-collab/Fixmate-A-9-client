import type { Metadata } from "next";
import SignInForm from "@/components/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign in | FixMate",
};

export default function SignInPage() {
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Welcome back</h1>
      <p className="mb-6 mt-2 text-[#94A3B8]">Sign in to manage your bookings and payments.</p>
      <SignInForm />
    </>
  );
}