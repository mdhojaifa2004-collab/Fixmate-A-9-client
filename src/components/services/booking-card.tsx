
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Clock, MapPin, ShieldCheck } from "@/components/ui/icons";
import { apiPost, getApiErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatUsd } from "@/lib/utils";

const TIMES = ["9:00 AM", "11:30 AM", "2:00 PM", "4:30 PM", "7:00 PM", "9:30 PM", "11:59 PM", "1:30 AM", "4:00 AM", "6:30 AM",];

type BookingCardProps = {
  price: number;
  time: string;
  serviceArea: string;
  serviceId: string;
  serviceName?: string;
};

type SaveBookingResponse = {
  success: boolean;
  booking: { _id: string };
};

const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";

function normalizePhoneNumber(value: string): string | null {
  const asciiPhone = Array.from(value, (character) => {
    const digit = BANGLA_DIGITS.indexOf(character);
    return digit === -1 ? character : String(digit);
  })
    .join("")
    .replace(/[\s().-]/g, "");

  const internationalPhone = asciiPhone.startsWith("00")
    ? `+${asciiPhone.slice(2)}`
    : asciiPhone;

  const bangladeshNumber = internationalPhone.startsWith("+880")
    ? internationalPhone.slice(4)
    : internationalPhone.startsWith("880")
      ? internationalPhone.slice(3)
      : null;

  if (bangladeshNumber !== null) {
    const mobileNumber = bangladeshNumber.startsWith("0")
      ? bangladeshNumber.slice(1)
      : bangladeshNumber;

    return /^1[3-9]\d{8}$/.test(mobileNumber)
      ? `+880${mobileNumber}`
      : null;
  }

  if (internationalPhone.startsWith("01")) {
    return /^01[3-9]\d{8}$/.test(internationalPhone)
      ? `+880${internationalPhone.slice(1)}`
      : null;
  }

  if (/^\+[1-9]\d{6,14}$/.test(internationalPhone)) {
    return internationalPhone;
  }

  if (/^[1-9]\d{6,14}$/.test(internationalPhone)) {
    return `+${internationalPhone}`;
  }

  return null;
}

// Local date: YYYY-MM-DD
function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Selected date readable format
function formatSelectedDate(date: string) {
  if (!date) return "";

  const [year, month, day] = date.split("-").map(Number);
  const selected = new Date(year, month - 1, day);

  return selected.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function BookingCard({
  price,
  time,
  serviceArea,
  serviceId,
  serviceName,
}: BookingCardProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Better Auth session: booking is only allowed for verified customers.
  const { data: session, isPending } = authClient.useSession();

  const [today, setToday] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState(TIMES[1]);

  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [problem, setProblem] = useState("");

  const [requested, setRequested] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const returnTo =
    serviceId != null ? `/services/${serviceId}` : pathname || "/services";
  const signInUrl = `/sign-in?callbackURL=${encodeURIComponent(returnTo)}`;

  // Browser-এর বর্তমান তারিখ নেওয়া
  useEffect(() => {
    const currentDate = getTodayDate();
    // Client-only initialization after mount avoids a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(currentDate);
    setSelectedDate(currentDate);
  }, []);

  function chooseDate(date: string) {
    setSelectedDate(date);
    setRequested(false);
    setError(null);
  }

  function chooseTime(slot: string) {
    setSelectedTime(slot);
    setRequested(false);
    setError(null);
  }

  // Booking request
  async function handleBook() {
    if (saving || isPending) return;

    setRequested(false);
    setError(null);

    // Verify the session before calling the protected API.
    if (!session?.user) {
      router.push(signInUrl);
      return;
    }

    if (session.user.role !== "customer") {
      setError(
        "Only customer accounts can book a service. Please sign in with a customer account."
      );
      return;
    }

    const normalizedPhone = normalizePhoneNumber(phone);

    if (!normalizedPhone) {
      setError("Enter a valid contact phone number.");
      return;
    }

    if (address.trim().length < 10) {
      setError("Enter your full service address (at least 10 characters).");
      return;
    }

    if (problem.trim().length < 20) {
      setError("Describe the problem in at least 20 characters.");
      return;
    }

    if (!selectedDate) {
      setError("Please select a repair date.");
      return;
    }

    if (selectedDate < getTodayDate()) {
      setError("Past dates are not allowed.");
      return;
    }

    setSaving(true);

    try {
      await apiPost<SaveBookingResponse>("/api/bookings", {
        serviceId,
        serviceName,

        // Existing backend field
        day: formatSelectedDate(selectedDate),

        // Actual selected date
        preferredDate: selectedDate,

        time: selectedTime,
        price,
        serviceArea,

        customerPhone: normalizedPhone,
        address: address.trim(),
        problemDescription: problem.trim(),
      });

      setRequested(true);
    } catch (err) {
      const status =
        typeof err === "object" && err !== null && "status" in err
          ? (err as { status?: number }).status
          : undefined;

      // A stale/expired session should go back to sign in, not show a raw 401.
      if (status === 401) {
        router.push(signInUrl);
        return;
      }

      if (status === 403) {
        setError("Only customer accounts can book a service.");
        return;
      }

      setError(
        getApiErrorMessage(err, "Booking failed. Please try again later.")
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <aside className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 lg:sticky lg:top-6">
      <p className="text-xs text-[#94A3B8]">Starting at</p>

      <p className="mt-1 text-3xl font-extrabold tracking-tight">
        {formatUsd(price)}
      </p>

      <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
        <li className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0" />
          About {time} on site
        </li>

        <li className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0" />
          Service area: {serviceArea}
        </li>

        <li className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          Pay after the repair
        </li>
      </ul>

      {/* Contact details required by the booking API */}
      <div className="mt-5 grid gap-2">
        <p className="text-sm font-semibold">Contact details</p>

        <label htmlFor="booking-phone" className="sr-only">
          Phone number
        </label>
        <input
          id="booking-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone number (+880 14xxxxxxx)"
          autoComplete="tel"
          className="h-11 w-full rounded-lg border border-[#293449] bg-[#090F1D] px-3 text-sm text-[#F8FAFC] outline-none transition placeholder:text-[#64748B] focus:border-[#6366F1]"
        />

        <label htmlFor="booking-address" className="sr-only">
          Service address
        </label>
        <input
          id="booking-address"
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Service address"
          autoComplete="street-address"
          className="h-11 w-full rounded-lg border border-[#293449] bg-[#090F1D] px-3 text-sm text-[#F8FAFC] outline-none transition placeholder:text-[#64748B] focus:border-[#6366F1]"
        />

        <label htmlFor="booking-problem" className="sr-only">
          Problem description
        </label>
        <textarea
          id="booking-problem"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="Describe the problem"
          rows={3}
          className="w-full resize-none rounded-lg border border-[#293449] bg-[#090F1D] px-3 py-2.5 text-sm text-[#F8FAFC] outline-none transition placeholder:text-[#64748B] focus:border-[#6366F1]"
        />
      </div>

      {/* Dynamic date picker */}
      <p className="mt-5 text-sm font-semibold">Choose a repair date</p>

      <input
        type="date"
        value={selectedDate}
        min={today || undefined}
        onChange={(e) => chooseDate(e.target.value)}
        disabled={!today}
        className="mt-2 h-11 w-full rounded-lg border border-[#293449] bg-[#090F1D] px-3 text-sm text-[#F8FAFC] outline-none transition focus:border-[#6366F1] disabled:opacity-50"
      />

      {selectedDate && (
        <p className="mt-2 text-xs text-[#94A3B8]">
          Selected date: {formatSelectedDate(selectedDate)}
        </p>
      )}

      {/* Time selection */}
      <p className="mt-4 text-sm font-semibold">Choose a time</p>

      <div className="mt-2 grid grid-cols-2 gap-2">
        {TIMES.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => chooseTime(slot)}
            aria-pressed={selectedTime === slot}
            className={`h-10 rounded-lg border text-sm font-semibold transition ${selectedTime === slot
              ? "border-[#6366F1] bg-[#6366F1]/10 text-[#F8FAFC]"
              : "border-[#293449] text-[#94A3B8] hover:border-[#A5B4FC]"
              }`}
          >
            {slot}
          </button>
        ))}
      </div>

      {/* Booking button */}
      <button
        type="button"
        onClick={handleBook}
        disabled={saving || !today || isPending}
        aria-busy={saving}
        className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#6366F1] text-[15px] font-semibold text-[#F8FAFC] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {saving ? "Booking..." : "Book repair"}
        <ArrowRight className="h-4 w-4" />
      </button>

      {/* Success and error messages */}
      {error ? (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/10 px-3 py-2 text-center text-xs text-[#EF4444]"
        >
          {error}
        </p>
      ) : requested ? (
        <p className="mt-3 rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-2 text-center text-xs text-[#22C55E]">
          Request saved for {formatSelectedDate(selectedDate)} at {selectedTime}.
        </p>
      ) : (
        <p className="mt-3 text-center text-xs text-[#94A3B8]">
          Free cancellation until the technician is on the way.
        </p>
      )}
    </aside>
  );
}
