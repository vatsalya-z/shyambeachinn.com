"use client";

import React, { useId, useState } from "react";
import { FaCalendarCheck, FaUsers } from "react-icons/fa";
import { IoCalendar } from "react-icons/io5";
import { ROOMS } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";

interface QuickAvailabilityBarProps {
  variant?: "inline" | "sticky";
}

export function QuickAvailabilityBar({
  variant = "inline",
}: QuickAvailabilityBarProps) {
  const { openBookingSheet } = useBooking();
  const baseId = useId();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults");
  const [roomName, setRoomName] = useState(ROOMS[0].name);

  const isSticky = variant === "sticky";
  const labelClass = isSticky
    ? "flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#526273] mb-1 px-1"
    : "flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#526273] mb-1 px-1";
  const fieldClass = isSticky
    ? "w-full h-10 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3 text-sm text-[#12202E] focus:border-[#0F6D72] focus:outline-none"
    : "w-full h-11 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3 text-sm text-[#12202E] focus:border-[#0F6D72] focus:outline-none";

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    openBookingSheet({ roomName, checkIn, checkOut, guests });
  }

  return (
    <form
      onSubmit={handleCheck}
      aria-label="Quick room availability check"
      className={
        isSticky
          ? "rounded-2xl xl:rounded-3xl bg-white/95 backdrop-blur-xl border border-[#E7E1D6] px-3.5 py-2.5 shadow-[0_14px_40px_rgba(7,24,41,0.24)]"
          : "rounded-3xl bg-white/95 backdrop-blur-xl border border-[#E7E1D6] p-3.5 sm:p-4 shadow-[0_20px_50px_rgba(7,24,41,0.22)]"
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3 items-end">
        <div>
          <label
            htmlFor={`${baseId}-checkin`}
            className={labelClass}
          >
            <IoCalendar className="h-3 w-3 text-[#2563EB]" />
            Check-in (10 AM)
          </label>
          <input
            id={`${baseId}-checkin`}
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-checkout`}
            className={labelClass}
          >
            <IoCalendar className="h-3 w-3 text-[#2563EB]" />
            Check-out (8 AM)
          </label>
          <input
            id={`${baseId}-checkout`}
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-guests`}
            className={labelClass}
          >
            <FaUsers className="h-3 w-3 text-[#0F6D72]" />
            Guests
          </label>
          <select
            id={`${baseId}-guests`}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={fieldClass}
          >
            <option>1 Adult</option>
            <option>2 Adults</option>
            <option>2 Adults + 1 Child</option>
            <option>3 Adults</option>
            <option>4 Guests (Family)</option>
            <option>5+ Guests (Group)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${baseId}-room`}
            className={
              isSticky
                ? "block text-[10px] font-semibold uppercase tracking-wider text-[#526273] mb-1 px-1"
                : "block text-[11px] font-semibold uppercase tracking-wider text-[#526273] mb-1 px-1"
            }
          >
            Room Type
          </label>
          <select
            id={`${baseId}-room`}
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            className={fieldClass}
          >
            {ROOMS.map((room) => (
              <option key={room.slug} value={room.name}>
                {room.shortName} (₹{room.startingTariff.toLocaleString("en-IN")}+)
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className={`btn-shimmer ${
            isSticky ? "h-10" : "h-11 sm:col-span-2 lg:col-span-1"
          } w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2239] px-4 text-sm font-semibold text-white hover:bg-[#0F6D72] active:scale-[0.98] transition cursor-pointer`}
        >
          <FaCalendarCheck className="h-4 w-4 text-[#C9973E]" />
          Check Availability
        </button>
      </div>
    </form>
  );
}
