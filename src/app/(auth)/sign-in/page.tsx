import type { Metadata } from "next";
import SignInForm from "@/components/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign in | FixMate",
};

type SignInPageProps = {
  searchParams: Promise<{ callbackURL?: string | string[] }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const params = await searchParams;
  const rawCallback = params.callbackURL;
  const callbackURL = Array.isArray(rawCallback)
    ? rawCallback[0]
    : rawCallback;

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Welcome back</h1>
      <p className="mb-6 mt-2 text-[#94A3B8]">Sign in to manage your bookings and payments.</p>
      <SignInForm callbackURL={callbackURL} />
    </>
  );
}
