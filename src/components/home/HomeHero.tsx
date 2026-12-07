"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  CalendarCheck2,
  Droplets,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Star,
  Waves,
} from "lucide-react";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import { WebGLWaterRipple } from "@/components/motion/WebGLWaterRipple";
import { QuickAvailabilityBar } from "@/components/sections/QuickAvailabilityBar";

export function HomeHero() {
  const { openBookingSheet } = useBooking();
  const [waterPaused, setWaterPaused] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#071829]">
      {/* ================= DESKTOP FLAGSHIP FULL-BLEED WEBGL HERO (>= md) ================= */}
      <div className="hidden md:block relative min-h-[780px] lg:min-h-[840px]">
        {/* Full-Bleed Interactive Pond Ripple WebGL Surface */}
        <div className="absolute inset-0">
          <WebGLWaterRipple
            src="/images/hero/home-desktop.jpg"
            alt="Hotel Dreamland Puri illuminated facade on New Marine Drive Road at dusk"
            priority
            sizes="100vw"
            ambientIntervalMs={2100}
            refractStrength={0.04}
            dropRadius={0.042}
            dropStrength={0.22}
            paused={waterPaused}
          />
          {/* Refined Editorial Left-Focus Scrim so right-side facade glows brightly */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071829]/90 via-[#071829]/52 to-[#071829]/18" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071829]/95 via-transparent to-[#071829]/45" />
        </div>

        {/* Desktop Content Overlay (pointer-events-none wrapper lets cursor ripple the water!) */}
        <div className="pointer-events-none relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-12 pb-12 flex flex-col justify-between min-h-[780px] lg:min-h-[840px]">
          {/* Top Water Status Bar */}
          <div className="flex items-center justify-between gap-4">
            <motion.a
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#071829]/72 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#071829]/90 transition"
            >
              <Star className="h-3.5 w-3.5 fill-[#C9973E] text-[#C9973E]" />
              <span>
                {HOTEL.rating.value} ★ ({HOTEL.rating.count.toLocaleString("en-IN")} Google Reviews)
              </span>
              <span className="text-white/45">·</span>
              <span className="text-[#C9973E]">Golden Beach, Puri</span>
            </motion.a>

            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              type="button"
              onClick={() => setWaterPaused((p) => !p)}
              aria-label={waterPaused ? "Resume water ripple simulation" : "Pause water ripple simulation"}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#071829]/68 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-[11px] font-medium text-white/90 hover:bg-[#071829]/90 transition cursor-pointer"
            >
              <Droplets className="h-3.5 w-3.5 text-[#5EEAD4]" />
              <span>Move cursor or click to ripple</span>
              {waterPaused ? (
                <Play className="h-3 w-3 text-[#C9973E]" />
              ) : (
                <Pause className="h-3 w-3 text-white/70" />
              )}
            </motion.button>
          </div>

          {/* Center 12-Col Editorial Grid */}
          <div className="grid grid-cols-12 gap-8 items-center my-auto py-8">
            <div className="col-span-7 space-y-5 text-white">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9973E]"
              >
                New Marine Drive Rd · Baliapanda Seafront
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, delay: 0.06 }}
                className="font-display text-5xl lg:text-[4rem] font-bold leading-[1.03] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
              >
                Wake Up Across From{" "}
                <span className="text-[#E7B75F]">Golden Beach</span> in Puri
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="text-base lg:text-lg text-white/90 leading-relaxed max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
              >
                Colonial coastal elegance meets newly renovated 4th &amp; 5th floor sea-view rooms — steps from the Bay of Bengal, 3 km from Shree Jagannath Temple, and home to{" "}
                <strong className="text-white font-semibold">
                  {HOTEL.restaurantName}
                </strong>
                .
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="pointer-events-auto flex flex-wrap items-center gap-3 pt-1"
              >
                <button
                  type="button"
                  onClick={() => openBookingSheet()}
                  className="btn-shimmer inline-flex h-12 items-center gap-2 rounded-2xl bg-[#C9973E] px-6 text-sm font-bold text-[#0B2239] shadow-lg hover:bg-[#dca94d] active:scale-[0.98] transition cursor-pointer"
                >
                  <CalendarCheck2 className="h-4 w-4" />
                  Check Rooms &amp; Book Direct
                </button>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#0F6D72] px-5 text-sm font-semibold text-white shadow-lg hover:bg-[#138086] active:scale-[0.98] transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Reception
                </a>
                <a
                  href={HOTEL.phoneHref}
                  className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#071829]/75 backdrop-blur-md border border-white/25 px-5 text-sm font-semibold text-white hover:bg-[#071829]/95 active:scale-[0.98] transition"
                >
                  <Phone className="h-4 w-4 text-[#C9973E]" />
                  {HOTEL.phoneDisplay}
                </a>
              </motion.div>
            </div>

            {/* Right Floating Luxury Quick-Peek Card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="col-span-5 flex justify-end"
            >
              <div className="pointer-events-auto w-full max-w-sm rounded-3xl bg-[#071829]/78 backdrop-blur-xl border border-white/18 p-4 text-white shadow-[0_24px_60px_rgba(0,0,0,0.45)] space-y-3.5">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src="/images/rooms/sea-view-balcony-room.jpg"
                    alt="Deluxe Sea View Room at Hotel Dreamland Puri"
                    fill
                    sizes="360px"
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-[#071829]/85 backdrop-blur-xs px-2.5 py-1 text-[10px] font-semibold text-[#E7B75F] border border-[#C9973E]/30">
                    4th &amp; 5th Floor Sea View
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/65">
                      Direct Tariff Starting
                    </p>
                    <p className="font-display text-2xl font-bold text-white">
                      ₹3,495 <span className="text-xs font-sans font-normal text-white/70">/ night</span>
                    </p>
                  </div>
                  <Link
                    href="/rooms"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/12 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white transition"
                  >
                    5 Room Types
                    <ArrowRight className="h-3.5 w-3.5 text-[#C9973E]" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/12 text-center">
                  <div className="rounded-xl bg-white/6 py-2 px-1">
                    <p className="text-xs font-bold text-[#E7B75F]">0 m</p>
                    <p className="text-[10px] text-white/70">Golden Beach</p>
                  </div>
                  <div className="rounded-xl bg-white/6 py-2 px-1">
                    <p className="text-xs font-bold text-white">9:00 AM</p>
                    <p className="text-[10px] text-white/70">Check-in</p>
                  </div>
                  <div className="rounded-xl bg-white/6 py-2 px-1">
                    <p className="text-xs font-bold text-[#5EEAD4]">Bengali</p>
                    <p className="text-[10px] text-white/70">Bay View Dining</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Frosted Availability Dock */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="pointer-events-auto"
          >
            <QuickAvailabilityBar />
          </motion.div>
        </div>
      </div>

      {/* ================= ANDROID MOBILE NATIVE HERO STAGE (< md) ================= */}
      <div className="md:hidden">
        {/* Top Interactive Pond-Ripple Portrait Stage */}
        <div className="relative h-[380px] sm:h-[420px] w-full">
          <WebGLWaterRipple
            src="/images/hero/home-mobile.jpg"
            alt="Hotel Dreamland Puri illuminated facade at dusk"
            priority
            sizes="100vw"
            ambientIntervalMs={2400}
            refractStrength={0.036}
            dropRadius={0.055}
            dropStrength={0.22}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#071829]/55 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071829]/75 via-[#071829]/20 to-transparent" />

          {/* Top Floating Rating & Ripple Pill */}
          <div className="pointer-events-none absolute top-3 inset-x-3 flex items-center justify-between gap-2">
            <a
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#071829]/78 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-semibold text-white"
            >
              <Star className="h-3 w-3 fill-[#C9973E] text-[#C9973E]" />
              <span>3.9 ★ (1,285)</span>
            </a>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#071829]/70 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-medium text-[#5EEAD4]">
              <Droplets className="h-3 w-3" />
              Tap water to ripple
            </span>
          </div>
        </div>

        {/* Native Android Material 3 Curved Content Sheet */}
        <div className="relative z-10 -mt-8 rounded-t-[30px] bg-[#FAF8F4] px-4 pt-5 pb-6 shadow-[0_-10px_30px_rgba(7,24,41,0.28)]">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#526273]/25" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0F6D72] flex items-center gap-1.5">
            <Waves className="h-3.5 w-3.5" />
            Golden Beach · New Marine Drive Rd, Puri
          </p>

          <h1 className="mt-1.5 font-display text-[32px] font-bold leading-[1.08] text-[#0B2239]">
            Wake Up Across From{" "}
            <span className="text-[#0F6D72]">Golden Beach</span> in Puri
          </h1>

          <p className="mt-2 text-[13px] text-[#526273] leading-relaxed">
            Colonial coastal stay with 4th &amp; 5th floor sea-view rooms, authentic Bengali meals at{" "}
            <strong className="text-[#0B2239]">{HOTEL.restaurantName}</strong>, 3 km from Shree Jagannath Temple.
          </p>

          {/* Android 4-Tile Tonal Quick Action Dock */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => openBookingSheet()}
              className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#0B2239] py-3 px-1 text-white shadow-xs active:scale-95 transition"
            >
              <CalendarCheck2 className="h-4 w-4 text-[#C9973E]" />
              <span className="text-[11px] font-semibold">Book</span>
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#0F6D72] py-3 px-1 text-white shadow-xs active:scale-95 transition"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="text-[11px] font-semibold">WhatsApp</span>
            </a>

            <a
              href={HOTEL.phoneHref}
              className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-white border border-[#E7E1D6] py-3 px-1 text-[#0B2239] shadow-2xs active:scale-95 transition"
            >
              <Phone className="h-4 w-4 text-[#C9973E]" />
              <span className="text-[11px] font-semibold">Call</span>
            </a>

            <a
              href={HOTEL.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-white border border-[#E7E1D6] py-3 px-1 text-[#0B2239] shadow-2xs active:scale-95 transition"
            >
              <MapPin className="h-4 w-4 text-[#0F6D72]" />
              <span className="text-[11px] font-semibold">Map</span>
            </a>
          </div>

          <div className="mt-4">
            <QuickAvailabilityBar />
          </div>
        </div>
      </div>
    </section>
  );
}
