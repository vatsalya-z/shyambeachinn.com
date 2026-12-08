"use client";

import React, { useId, useState } from "react";
import { FaCalendarCheck, FaUsers } from "react-icons/fa";
import {
  IoArrowForward,
  IoBed,
  IoCalendar,
  IoChevronDown,
} from "react-icons/io5";
import { ROOMS } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import { trackAvailabilitySearch } from "@/lib/analytics";

interface QuickAvailabilityBarProps {
  variant?: "inline" | "sticky";
}

const GUEST_OPTIONS = [
  "1 Adult",
  "2 Adults",
  "2 Adults + 1 Child",
  "3 Adults",
  "4 Guests (Family)",
  "5+ Guests (Group)",
];

export function QuickAvailabilityBar({
  variant = "inline",
}: QuickAvailabilityBarProps) {
  const { openBookingSheet } = useBooking();
  const baseId = useId();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults");
  const [roomName, setRoomName] = useState(ROOMS[0].name);

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    trackAvailabilitySearch(roomName, guests, variant);
    openBookingSheet({ roomName, checkIn, checkOut, guests });
  }

  if (variant === "sticky") {
    const segmentClass =
      "relative group rounded-xl px-3.5 py-2 hover:bg-white/[0.06] focus-within:bg-white/[0.09] transition-colors after:content-[''] after:absolute after:right-0 after:top-2.5 after:bottom-2.5 after:w-[1px] after:bg-white/12";

    return (
      <form
        onSubmit={handleCheck}
        aria-label="Quick room availability check"
        className="relative overflow-hidden rounded-[22px] xl:rounded-[26px] bg-[#071829]/92 backdrop-blur-2xl border border-[#D9AD62]/35 ring-1 ring-white/10 p-2 pl-3 shadow-[0_22px_56px_rgba(4,14,28,0.52)]"
      >
        {/* Specular Champagne-Gold Top Highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D9AD62]/70 to-transparent"
        />

        <div className="grid grid-cols-5 items-center gap-1.5">
          {/* Check-in */}
          <div className={segmentClass}>
            <label
              htmlFor={`${baseId}-checkin`}
              className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D9AD62] mb-0.5 cursor-pointer"
            >
              <IoCalendar className="h-3 w-3 text-[#38BDF8] shrink-0" />
              Check-in (10 AM)
            </label>
            <input
              id={`${baseId}-checkin`}
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent text-[13.5px] font-medium text-[#F8F5EF] focus:outline-none [color-scheme:dark] cursor-pointer"
            />
          </div>

          {/* Check-out */}
          <div className={segmentClass}>
            <label
              htmlFor={`${baseId}-checkout`}
              className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D9AD62] mb-0.5 cursor-pointer"
            >
              <IoCalendar className="h-3 w-3 text-[#38BDF8] shrink-0" />
              Check-out (8 AM)
            </label>
            <input
              id={`${baseId}-checkout`}
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-[13.5px] font-medium text-[#F8F5EF] focus:outline-none [color-scheme:dark] cursor-pointer"
            />
          </div>

          {/* Guests */}
          <div className={segmentClass}>
            <label
              htmlFor={`${baseId}-guests`}
              className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D9AD62] mb-0.5 cursor-pointer"
            >
              <FaUsers className="h-3 w-3 text-[#2DD4BF] shrink-0" />
              Guests
            </label>
            <div className="relative flex items-center">
              <select
                id={`${baseId}-guests`}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full appearance-none bg-transparent pr-5 text-[13.5px] font-medium text-[#F8F5EF] focus:outline-none cursor-pointer truncate"
              >
                {GUEST_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#0B2239] text-[#F8F5EF]">
                    {opt}
                  </option>
                ))}
              </select>
              <IoChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-[#D9AD62]/80"
              />
            </div>
          </div>

          {/* Room Type */}
          <div className="relative group rounded-xl px-3.5 py-2 hover:bg-white/[0.06] focus-within:bg-white/[0.09] transition-colors">
            <label
              htmlFor={`${baseId}-room`}
              className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D9AD62] mb-0.5 cursor-pointer"
            >
              <IoBed className="h-3.5 w-3.5 text-[#D9AD62] shrink-0" />
              Room Type
            </label>
            <div className="relative flex items-center">
              <select
                id={`${baseId}-room`}
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="w-full appearance-none bg-transparent pr-5 text-[13.5px] font-medium text-[#F8F5EF] focus:outline-none cursor-pointer truncate"
              >
                {ROOMS.map((room) => (
                  <option
                    key={room.slug}
                    value={room.name}
                    className="bg-[#0B2239] text-[#F8F5EF]"
                  >
                    {room.shortName} (₹{room.startingTariff.toLocaleString("en-IN")}+)
                  </option>
                ))}
              </select>
              <IoChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-[#D9AD62]/80"
              />
            </div>
          </div>

          {/* Signature Champagne-Gold CTA */}
          <button
            type="submit"
            className="group btn-shimmer h-[52px] w-full inline-flex items-center justify-center gap-2 rounded-[16px] bg-gradient-to-r from-[#C9973E] via-[#E1B96A] to-[#C9973E] px-4 text-[13.5px] font-bold tracking-[0.01em] text-[#071829] shadow-[0_8px_24px_rgba(201,151,62,0.36)] hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
          >
            <FaCalendarCheck className="h-4 w-4 text-[#071829] shrink-0" />
            <span>Check Availability</span>
            <IoArrowForward className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" />
          </button>
        </div>
      </form>
    );
  }

  const inlineFieldClass =
    "w-full h-11 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3 text-sm font-medium text-[#0B2239] hover:border-[#C9973E]/60 focus:border-[#0F6D72] focus:ring-2 focus:ring-[#0F6D72]/15 focus:outline-none transition";

  return (
    <form
      onSubmit={handleCheck}
      aria-label="Quick room availability check"
      className="relative overflow-hidden rounded-[24px] bg-white border border-[#E2D8C7] p-4 sm:p-5 shadow-[0_14px_38px_rgba(11,34,57,0.10)]"
    >
      {/* Top Luxury Gradient Accent Strip */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0B2239] via-[#C9973E] to-[#0F6D72]"
      />

      {/* Compact Boutique Header Row */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#EFE9DE]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#C9973E]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B2239]">
            Direct Booking · Best Rate
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#0F6D72]">
          10 AM Check-in
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <div>
          <label
            htmlFor={`${baseId}-checkin`}
            className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#526273] mb-1.5 px-0.5"
          >
            <IoCalendar className="h-3.5 w-3.5 text-[#0284C7]" />
            Check-in (10 AM)
          </label>
          <input
            id={`${baseId}-checkin`}
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className={inlineFieldClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-checkout`}
            className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#526273] mb-1.5 px-0.5"
          >
            <IoCalendar className="h-3.5 w-3.5 text-[#0284C7]" />
            Check-out (8 AM)
          </label>
          <input
            id={`${baseId}-checkout`}
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className={inlineFieldClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-guests`}
            className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#526273] mb-1.5 px-0.5"
          >
            <FaUsers className="h-3.5 w-3.5 text-[#0F6D72]" />
            Guests
          </label>
          <div className="relative">
            <select
              id={`${baseId}-guests`}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className={`${inlineFieldClass} appearance-none pr-8 cursor-pointer`}
            >
              {GUEST_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <IoChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#526273]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`${baseId}-room`}
            className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#526273] mb-1.5 px-0.5"
          >
            <IoBed className="h-3.5 w-3.5 text-[#C9973E]" />
            Room Type
          </label>
          <div className="relative">
            <select
              id={`${baseId}-room`}
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              className={`${inlineFieldClass} appearance-none pr-8 cursor-pointer`}
            >
              {ROOMS.map((room) => (
                <option key={room.slug} value={room.name}>
                  {room.shortName} (₹{room.startingTariff.toLocaleString("en-IN")}+)
                </option>
              ))}
            </select>
            <IoChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#526273]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="group btn-shimmer sm:col-span-2 lg:col-span-1 h-12 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B2239] via-[#102E4A] to-[#0F6D72] px-4 text-sm font-semibold text-white shadow-md hover:shadow-lg active:scale-[0.98] transition cursor-pointer"
        >
          <FaCalendarCheck className="h-4 w-4 text-[#D9AD62]" />
          <span>Check Availability</span>
          <IoArrowForward className="h-4 w-4 text-[#D9AD62] transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}
