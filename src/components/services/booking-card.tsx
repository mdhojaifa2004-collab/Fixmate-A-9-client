"use client";

import { useState } from "react";
import { ArrowRight, Clock, MapPin, ShieldCheck } from "@/components/ui/icons";
import { formatTaka } from "@/lib/utils";

// Mock booking days and times from the PDF. A real calendar will replace these later.
const DAYS = ["Tue 24", "Wed 25", "Thu 26"];
const TIMES = ["9:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"];

type BookingCardProps = {
  price: number;
  time: string;
  serviceArea: string;
};

export function BookingCard({ price, time, serviceArea }: BookingCardProps) {
  const [selectedDay, setSelectedDay] = useState(DAYS[0]);
  const [selectedTime, setSelectedTime] = useState(TIMES[1]);
  const [requested, setRequested] = useState(false);

  function chooseDay(day: string) {
    setSelectedDay(day);
    setRequested(false);
  }

  function chooseTime(slot: string) {
    setSelectedTime(slot);
    setRequested(false);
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

      <p className="mt-5 text-sm font-semibold">Choose a day</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {DAYS.map((day) => (
          <button
            key={day}
            type="button"
            onClick={() => chooseDay(day)}
            aria-pressed={selectedDay === day}
            className={`h-10 rounded-lg border text-sm font-semibold transition ${
              selectedDay === day
                ? "border-[#6366F1] bg-[#6366F1]/10 text-[#F8FAFC]"
                : "border-[#293449] text-[#94A3B8] hover:border-[#A5B4FC]"
            }`}
          >
            {day}
          </button>
        ))}
      </div>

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

      <button
        type="button"
        onClick={() => setRequested(true)}
        className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#6366F1] text-[15px] font-semibold text-[#F8FAFC] transition hover:brightness-110"
      >
        Book repair
        <ArrowRight className="h-4 w-4" />
      </button>

      {requested ? (
        <p className="mt-3 rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-2 text-center text-xs text-[#22C55E]">
          Request saved for {selectedDay} at {selectedTime}. Demo only.
        </p>
      ) : (
        <p className="mt-3 text-center text-xs text-[#94A3B8]">
          Free cancellation until the technician is on the way.
        </p>
      )}
    </aside>
  );
}
