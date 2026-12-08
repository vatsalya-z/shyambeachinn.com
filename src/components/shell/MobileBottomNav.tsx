"use client";

import React from "react";
import { FaCalendarCheck, FaWhatsapp } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import { trackContactClick } from "@/lib/analytics";

export function MobileBottomNav() {
  const { openBookingSheet } = useBooking();

  return (
    <nav
      aria-label="Mobile quick booking bar"
      className="fixed inset-x-0 bottom-0 z-40 w-full max-w-full overflow-visible md:hidden border-t border-[#E7E1D6] bg-[#FAF8F4]/96 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(11,34,57,0.10)]"
    >
      <div className="grid grid-cols-3 items-end h-[66px] px-3 pb-1.5">
        {/* Left: Book Button */}
        <button
          type="button"
          onClick={() => openBookingSheet()}
          className="flex flex-col items-center justify-center gap-1 py-1 active:scale-95 transition-transform cursor-pointer"
        >
          <span className="flex h-9 w-12 items-center justify-center rounded-2xl bg-[#0B2239]/8">
            <FaCalendarCheck
              className="h-[18px] w-[18px] text-[#C9973E]"
              aria-hidden="true"
            />
          </span>
          <span className="text-[11px] font-semibold leading-none text-[#0B2239]">
            Book
          </span>
        </button>

        {/* Center (Raised Upward): WhatsApp Button */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onClick={() => trackContactClick("whatsapp", "mobile_bottom_nav")}
          className="flex flex-col items-center justify-end active:scale-95 transition-transform"
        >
          <span className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white ring-4 ring-[#FAF8F4] shadow-[0_8px_24px_rgba(37,211,102,0.45)]">
            <FaWhatsapp className="h-7 w-7 text-white" aria-hidden="true" />
          </span>
          <span className="mt-1 text-[11px] font-bold leading-none text-[#128C7E]">
            WhatsApp
          </span>
        </a>

        {/* Right: Call Button */}
        <a
          href={HOTEL.phoneHref}
          aria-label={`Call ${HOTEL.phoneDisplay}`}
          onClick={() => trackContactClick("phone", "mobile_bottom_nav")}
          className="flex flex-col items-center justify-center gap-1 py-1 active:scale-95 transition-transform"
        >
          <span className="flex h-9 w-12 items-center justify-center rounded-2xl bg-[#0284C7]/10">
            <IoCall
              className="h-[18px] w-[18px] text-[#0284C7]"
              aria-hidden="true"
            />
          </span>
          <span className="text-[11px] font-semibold leading-none text-[#0B2239]">
            Call
          </span>
        </a>
      </div>
    </nav>
  );
}
