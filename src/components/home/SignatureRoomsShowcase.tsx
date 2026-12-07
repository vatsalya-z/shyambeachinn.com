"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { FaCalendarCheck, FaCheck, FaUsers, FaWhatsapp } from "react-icons/fa";
import { IoArrowForward, IoCall } from "react-icons/io5";
import { HOTEL, ROOMS, getWhatsAppUrl } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  CenterFocusBand,
  EditorialHeadline,
  HorizontalCardDeck,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { RoomCard } from "@/components/rooms/RoomCard";

export function SignatureRoomsShowcase() {
  const { openBookingSheet } = useBooking();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeRoom = ROOMS[selectedIdx] || ROOMS[0];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14 overflow-x-clip">
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 text-center lg:text-left">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
            Curated Stays · Renovated &amp; Heritage Wings
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0B2239]">
            <EditorialHeadline
              segments={[{ text: "Signature Rooms & Sea-View Suites" }]}
            />
          </h2>
          <p className="mt-2 text-sm text-[#526273] max-w-2xl mx-auto lg:mx-0">
            Select any room category to inspect verified photos, floor details, and direct front-desk booking options.
          </p>
        </div>

        <Link
          href="/rooms"
          className="hidden lg:inline-flex group/link items-center gap-1.5 rounded-full bg-white border border-[#E7E1D6] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B2239] hover:border-[#0F6D72] hover:text-[#0F6D72] transition shrink-0"
        >
          Compare All 5 Rooms
          <IoArrowForward className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
        </Link>
      </Reveal>

      {/* DESKTOP (>= lg): Center-Focused Master-Detail Luxury Stage */}
      <CenterFocusBand className="hidden lg:grid grid-cols-12 gap-6 items-stretch">
        {/* Left 7 cols: Active Room Spotlight */}
        <div className="col-span-7 flex flex-col overflow-hidden rounded-3xl bg-white border border-[#E7E1D6] shadow-sm">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B2239]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoom.slug}
                initial={{ opacity: 0.35, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={activeRoom.images[0]}
                  alt={activeRoom.name}
                  fill
                  sizes="55vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#071829]/85 backdrop-blur-md border border-white/15 px-3.5 py-1 text-xs font-semibold text-[#E7B75F]">
                {activeRoom.statusBadge}
              </span>
              <span className="rounded-full bg-white/92 px-3 py-1 text-xs font-bold text-[#0B2239]">
                {activeRoom.floorInfo}
              </span>
            </div>

            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5EEAD4]">
                  {activeRoom.viewType}
                </p>
                <h3 className="font-display text-3xl font-bold leading-tight">
                  {activeRoom.name}
                </h3>
              </div>
              <div className="text-right shrink-0 rounded-2xl bg-[#071829]/85 backdrop-blur-md border border-white/15 px-4 py-2">
                <p className="text-[10px] uppercase tracking-wider text-white/70">
                  From
                </p>
                <p className="text-xl font-bold text-[#E7B75F]">
                  ₹{activeRoom.startingTariff.toLocaleString("en-IN")}
                  <span className="text-xs font-normal text-white/75">/nt</span>
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#526273]">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-3 py-1 font-medium text-[#0B2239]">
                  <FaUsers className="h-3.5 w-3.5 text-[#0F6D72]" />
                  {activeRoom.occupancy}
                </span>
                <span className="rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-3 py-1 font-medium text-[#0B2239]">
                  {activeRoom.bedConfig}
                </span>
              </div>

              <p className="text-sm text-[#526273] leading-relaxed">
                {activeRoom.description}
              </p>

              <ul className="grid grid-cols-2 gap-2 text-xs text-[#12202E]">
                {activeRoom.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <FaCheck className="h-3 w-3 text-[#16A34A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#E7E1D6]">
              <button
                type="button"
                onClick={() => openBookingSheet({ roomName: activeRoom.name })}
                className="btn-shimmer flex-1 h-11 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-5 text-sm font-semibold text-white hover:bg-[#0F6D72] transition cursor-pointer"
              >
                <FaCalendarCheck className="h-4 w-4 text-[#C9973E]" />
                Book {activeRoom.shortName}
              </button>
              <a
                href={getWhatsAppUrl(
                  `Hello Hotel Dreamland Puri, please share availability for "${activeRoom.name}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#128C7E] px-4 text-sm font-semibold text-white hover:bg-[#0f7a6d] transition"
              >
                <FaWhatsapp className="h-4 w-4 text-white" />
                WhatsApp
              </a>
              <a
                href={HOTEL.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[#E7E1D6] bg-[#FAF8F4] px-4 text-sm font-semibold text-[#0B2239] hover:border-[#0284C7] transition"
              >
                <IoCall className="h-4 w-4 text-[#0284C7]" />
                Call
              </a>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Horizontal Staggered Room Selector List */}
        <HorizontalCardDeck
          direction="right"
          stagger={0.075}
          className="col-span-5 flex flex-col justify-between gap-3"
        >
          {ROOMS.map((room, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={room.slug}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`group relative flex items-center gap-3.5 rounded-2xl p-3 text-left transition-all duration-300 cursor-pointer hover:-translate-x-1 ${
                  active
                    ? "bg-[#0B2239] text-white shadow-md border border-[#0B2239]"
                    : "bg-white border border-[#E7E1D6] hover:border-[#0F6D72]/60 hover:shadow-sm text-[#12202E]"
                }`}
              >
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#0B2239]/10">
                  <Image
                    src={room.images[0]}
                    alt={room.shortName}
                    fill
                    sizes="96px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider ${
                        active ? "text-[#C9973E]" : "text-[#0F6D72]"
                      }`}
                    >
                      {room.floorInfo}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        active ? "text-[#E7B75F]" : "text-[#0B2239]"
                      }`}
                    >
                      ₹{room.startingTariff.toLocaleString("en-IN")}+
                    </span>
                  </div>
                  <h3 className="mt-0.5 font-display text-lg font-bold leading-snug truncate">
                    {room.name}
                  </h3>
                  <p
                    className={`mt-0.5 text-xs truncate ${
                      active ? "text-white/75" : "text-[#526273]"
                    }`}
                  >
                    {room.occupancy} · {room.viewType}
                  </p>
                </div>
              </button>
            );
          })}
        </HorizontalCardDeck>
      </CenterFocusBand>

      {/* MOBILE / TABLET (< lg): Native Balanced 2-Column Grid */}
      <HorizontalCardDeck
        direction="alternate"
        stagger={0.07}
        className="lg:hidden grid grid-cols-2 gap-2.5 sm:gap-4"
      >
        {ROOMS.map((room, idx) => (
          <div
            key={room.slug}
            className={idx === ROOMS.length - 1 ? "col-span-2" : ""}
          >
            <RoomCard room={room} compact />
          </div>
        ))}
      </HorizontalCardDeck>

      {/* Mobile Centered CTA Below Rooms Grid */}
      <div className="mt-6 flex justify-center lg:hidden">
        <Link
          href="/rooms"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#E7E1D6] px-5 py-2.5 text-xs font-semibold text-[#0B2239] shadow-xs active:scale-95 transition"
        >
          Compare All 5 Rooms
          <IoArrowForward className="h-4 w-4 text-[#0F6D72]" />
        </Link>
      </div>
    </section>
  );
}
