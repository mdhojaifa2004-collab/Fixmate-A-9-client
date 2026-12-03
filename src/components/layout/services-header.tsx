
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Wrench } from "@/components/ui/icons";
import { authClient, signOut } from "@/lib/auth-client";

// Shared header for the services pages.
export function ServicesHeader() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // Get the logged-in user's profile photo.
  const profileImage =
    (user as typeof user & { photo?: string })?.photo ||
    user?.image ||
    "";

  // Show the user's first name initial if no photo exists.
  const avatarInitial =
    user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  const dashboardHref =
    user?.role === "technician"
      ? "/dashboard/technician-dashboard"
      : user?.role === "admin"
        ? "/dashboard/admin-dashboard"
        : "/dashboard/customer-dashboard";

  const handleLogout = async () => {
    try {
      await signOut();
    } finally {
      router.refresh();
    }
  };

  return (
    <header className="border-b border-[#293449]">
      <div className="mx-auto flex min-h-[68px] max-w-[1200px] items-center gap-4 px-6 py-2.5 md:gap-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-extrabold sm:gap-2.5 sm:text-xl"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#6366F1]">
            <Wrench className="h-5 w-5" />
          </span>
          FixMate
        </Link>

        <nav className="hidden flex-1 gap-6 text-sm text-[#94A3B8] md:flex">
          <Link href="/services" className="text-[#F8FAFC]">
            Services
          </Link>
          <Link href="/#how-it-works" className="hover:text-[#F8FAFC]">
            How it works
          </Link>
          <Link href="/#technicians" className="hover:text-[#F8FAFC]">
            Technicians
          </Link>
          <Link href="/#why-fixmate" className="hover:text-[#F8FAFC]">
            About
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {isPending ? (
            <span
              aria-hidden="true"
              className="h-10 w-[156px] rounded-[10px] bg-[#293449]/60 sm:h-11"
            />
          ) : user ? (
            <>
              {/* User profile avatar */}
              <Link
                href={dashboardHref}
                aria-label="Open dashboard"
                title="My Dashboard"
                className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#6366F1] bg-[#293449] sm:h-11 sm:w-11"
              >
                {profileImage ? (
                  <Image
                    src={profileImage}
                    alt={`${user.name || "User"} profile`}
                    fill
                    sizes="44px"
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-sm font-bold text-white">
                    {avatarInitial}
                  </span>
                )}
              </Link>

              <Link
                href={dashboardHref}
                className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-[10px] border border-[#293449] px-3.5 text-sm font-semibold transition hover:border-[#A5B4FC] sm:h-11 sm:px-5 sm:text-[15px]"
              >
                Dashboard
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-[10px] bg-[#6366F1] px-3.5 text-sm font-semibold transition hover:brightness-110 sm:h-11 sm:px-5 sm:text-[15px]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-[10px] border border-[#293449] px-3.5 text-sm font-semibold transition hover:border-[#A5B4FC] sm:h-11 sm:px-5 sm:text-[15px]"
              >
                Sign In
              </Link>

              <Link
                href="/sign-up"
                className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-[10px] bg-[#6366F1] px-3.5 text-sm font-semibold transition hover:brightness-110 sm:h-11 sm:px-5 sm:text-[15px]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
