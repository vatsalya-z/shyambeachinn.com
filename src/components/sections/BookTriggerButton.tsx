"use client";

import React from "react";
import { FaCalendarCheck } from "react-icons/fa";
import { useBooking } from "@/components/booking/BookingProvider";

interface BookTriggerButtonProps {
  label?: string;
  roomName?: string;
  className?: string;
}

export function BookTriggerButton({
  label = "Book Direct",
  roomName,
  className = "inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#C9973E] px-5 sm:px-6 text-xs sm:text-sm font-bold text-[#0B2239] shadow-sm hover:bg-[#d8a74e] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9973E] transition cursor-pointer",
}: BookTriggerButtonProps) {
  const { openBookingSheet } = useBooking();

  return (
    <button
      type="button"
      onClick={() => openBookingSheet(roomName ? { roomName } : undefined)}
      className={className}
    >
      <FaCalendarCheck className="h-4 w-4" />
      {label}
    </button>
  );
}
