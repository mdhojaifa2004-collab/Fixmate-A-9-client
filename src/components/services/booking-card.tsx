
"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Clock, MapPin, ShieldCheck } from "@/components/ui/icons";
import { apiPost, getApiErrorMessage } from "@/lib/api";
import { formatTaka } from "@/lib/utils";

const TIMES = ["9:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"];

type BookingCardProps = {
  price: number;
  time: string;
  serviceArea: string;
  serviceId?: string | number;
  serviceName?: string;
};

type SaveBookingResponse = {
  success: boolean;
  booking: { _id: string };
};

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
  const [today, setToday] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState(TIMES[1]);

  const [requested, setRequested] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Browser-এর বর্তমান তারিখ নেওয়া
  useEffect(() => {
    const currentDate = getTodayDate();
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
    if (saving) return;

    setRequested(false);
    setError(null);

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
      });

      setRequested(true);
    } catch (err) {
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
        {formatTaka(price)}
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
            className={`h-10 rounded-lg border text-sm font-semibold transition ${
              selectedTime === slot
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
        disabled={saving || !today}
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
