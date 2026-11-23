import type { Metadata } from "next";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Create account | FixMate",
};

export default function SignUpPage() {
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Create your account</h1>
      <p className="mb-6 mt-2 text-[#94A3B8]">Join FixMate to book repairs or list your services.</p>
      <SignUpForm />
    </>
  );
}