"use client";

import React from "react";
import { FaCalendarCheck, FaWhatsapp } from "react-icons/fa";
import { IoCall, IoLocationSharp } from "react-icons/io5";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  CenterFocusBand,
  MagneticWrap,
} from "@/components/motion/MotionPrimitives";

interface CtaBannerProps {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  defaultRoom?: string;
}

export function CtaBanner({
  eyebrow = "Direct Reservation Desk",
  heading = "Book Your Stay Directly at Shyam Beach Inn Puri",
  subtext = "Speak directly with our polite front-office team for Deluxe King, Executive Balcony, and 3/4-Bed Family rooms near Golden Beach — starting from ₹2,037/night.",
  defaultRoom,
}: CtaBannerProps) {
  const { openBookingSheet } = useBooking();

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <CenterFocusBand>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071829] via-[#0B2239] to-[#0F6D72] p-6 sm:p-10 lg:p-12 text-white shadow-xl border border-white/10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C9973E]/20 blur-3xl pointer-events-none animate-aura" />
          <div className="absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-[#0F6D72]/25 blur-3xl pointer-events-none animate-aura" />
          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-3 text-center lg:text-left mx-auto lg:mx-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9973E]">
                {eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                {heading}
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {subtext}
              </p>
              <p className="text-xs text-white/70 pt-1">
                Check-in {HOTEL.checkInTime} · Check-out {HOTEL.checkOutTime} ·{" "}
                {HOTEL.address.plusCode}
              </p>
            </div>

            <div className="flex flex-col items-center sm:flex-row sm:justify-center lg:flex-col lg:items-stretch xl:flex-row gap-3 shrink-0">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => openBookingSheet({ roomName: defaultRoom })}
                  className="btn-shimmer w-full inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#C9973E] px-6 text-sm font-bold text-[#0B2239] shadow-md hover:bg-[#d7a64f] hover:-translate-y-0.5 active:scale-[0.98] transition cursor-pointer"
                >
                  <FaCalendarCheck className="h-4 w-4" />
                  Book Inquiry Now
                </button>
              </MagneticWrap>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#128C7E] border border-white/25 px-5 text-sm font-semibold text-white hover:bg-[#0f7a6d] hover:-translate-y-0.5 active:scale-[0.98] transition"
              >
                <FaWhatsapp className="h-4 w-4 text-white" />
                WhatsApp {HOTEL.phoneDisplay}
              </a>

              <div className="grid grid-cols-2 sm:flex gap-2">
                <a
                  href={HOTEL.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-white/10 border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white/20 hover:-translate-y-0.5 active:scale-[0.98] transition"
                >
                  <IoCall className="h-4 w-4 text-[#38BDF8]" />
                  Call Desk
                </a>
                <a
                  href={HOTEL.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-white/10 border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white/20 hover:-translate-y-0.5 active:scale-[0.98] transition"
                >
                  <IoLocationSharp className="h-4 w-4 text-[#FF6B5B]" />
                  Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </CenterFocusBand>
    </section>
  );
}
