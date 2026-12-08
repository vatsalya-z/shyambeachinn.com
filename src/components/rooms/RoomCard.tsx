"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaCalendarCheck, FaCheck, FaUsers, FaWhatsapp } from "react-icons/fa";
import { IoCall, IoChevronBack, IoChevronForward } from "react-icons/io5";
import { HOTEL, getWhatsAppUrl, type RoomCategory } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import { trackContactClick, trackViewRoom } from "@/lib/analytics";

interface RoomCardProps {
  room: RoomCategory;
  compact?: boolean;
}

export function RoomCard({ room, compact = false }: RoomCardProps) {
  const { openBookingSheet } = useBooking();
  const [imgIndex, setImgIndex] = useState(0);

  const images = room.images;
  const activeSrc = images[imgIndex] || images[0];

  function prevImg(e: React.MouseEvent) {
    e.stopPropagation();
    setImgIndex((i) => (i - 1 + images.length) % images.length);
  }

  function nextImg(e: React.MouseEvent) {
    e.stopPropagation();
    setImgIndex((i) => (i + 1) % images.length);
  }

  const whatsappRoomUrl = getWhatsAppUrl(
    `Hello Shyam Beach Inn Puri, I'd like to inquire about booking the "${room.name}" (starting ₹${room.startingTariff}/night). Please share availability and tariff.`
  );

  return (
    <article
      id={room.slug}
      className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-[#E7E1D6] shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-[#C9973E]/55 transition-all duration-300"
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#0B2239]/5">
        <Image
          src={activeSrc}
          alt={`${room.name} at Shyam Beach Inn Puri`}
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2 md:p-3 pointer-events-none">
          <span className="rounded-full bg-[#0B2239]/90 px-2 md:px-3 py-0.5 md:py-1 text-[9px] md:text-[11px] font-semibold text-white border border-white/15 truncate max-w-[92%] md:max-w-[68%]">
            {room.statusBadge}
          </span>
          <span className="hidden md:inline-block rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0B2239] shadow-2xs">
            {room.floorInfo}
          </span>
        </div>

        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={prevImg}
              aria-label="Previous room photo"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs hover:bg-black/70 transition cursor-pointer"
            >
              <IoChevronBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextImg}
              aria-label="Next room photo"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs hover:bg-black/70 transition cursor-pointer"
            >
              <IoChevronForward className="h-4 w-4" />
            </button>
            <div className="absolute bottom-2.5 inset-x-0 flex justify-center gap-1.5">
              {images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`View photo ${idx + 1}`}
                  onClick={() => setImgIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === imgIndex ? "w-5 bg-white" : "w-1.5 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>

      <div className={`flex flex-1 flex-col ${compact ? "p-3 sm:p-4" : "p-3 md:p-5"}`}>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1 md:gap-2.5">
          <div className="min-w-0">
            <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.1em] md:tracking-[0.12em] text-[#0F6D72] truncate">
              {room.viewType}
            </p>
            <h3
              className={`mt-0.5 font-display font-bold text-[#0B2239] leading-snug line-clamp-2 ${
                compact
                  ? "text-base sm:text-lg md:text-xl min-h-[2.5rem] sm:min-h-[3rem]"
                  : "text-base sm:text-xl md:text-2xl min-h-[2.625rem] sm:min-h-[3.25rem] md:min-h-[3.85rem]"
              }`}
            >
              {room.name}
            </h3>
          </div>
          <div className="flex items-baseline gap-1 md:block md:text-right shrink-0">
            <p className="hidden md:block text-[10px] text-[#526273]">From</p>
            <p className={compact ? "text-sm md:text-base font-bold text-[#0B2239]" : "text-sm md:text-lg font-bold text-[#0B2239]"}>
              ₹{room.startingTariff.toLocaleString("en-IN")}
            </p>
            <p className="text-[10px] text-[#526273]">/ night</p>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] md:text-xs text-[#526273]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-2 md:px-2.5 py-0.5 font-medium whitespace-nowrap">
            <FaUsers className="h-3 w-3 text-[#0F6D72] shrink-0" />
            {room.occupancy}
          </span>
          <span className="hidden sm:inline-block rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-2.5 py-0.5 font-medium whitespace-nowrap">
            {room.bedConfig}
          </span>
        </div>

        <p
          className={`mt-2 text-[11px] sm:text-xs text-[#526273] leading-relaxed ${
            compact
              ? "line-clamp-2 min-h-[2.1rem]"
              : "md:text-sm line-clamp-2 md:line-clamp-3 min-h-[2.1rem] md:min-h-[4.25rem]"
          }`}
        >
          {room.description}
        </p>

        {!compact ? (
          <ul className="hidden md:grid mt-3.5 grid-cols-1 gap-y-1.5 text-xs text-[#12202E] content-start">
            {room.highlights.slice(0, 4).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <FaCheck className="h-3 w-3 mt-0.5 text-[#0F6D72] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className={`mt-auto ${compact ? "pt-3 space-y-1.5" : "pt-3 md:pt-5 space-y-1.5 md:space-y-2"}`}>
          <button
            type="button"
            onClick={() => openBookingSheet({ roomName: room.name })}
            className={`w-full ${compact ? "h-9 md:h-10" : "h-9 md:h-11"} inline-flex items-center justify-center gap-1.5 md:gap-2 rounded-xl md:rounded-2xl bg-[#0B2239] px-2.5 md:px-4 text-[11px] md:text-xs font-semibold text-white hover:bg-[#0F6D72] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer touch-manipulation`}
          >
            <FaCalendarCheck className="h-3.5 w-3.5 text-[#C9973E] shrink-0" aria-hidden="true" />
            <span className="md:hidden">Book / Enquire</span>
            <span className="hidden md:inline">Enquire / Book Room</span>
          </button>

          <div className="grid grid-cols-2 gap-1.5">
            <a
              href={whatsappRoomUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex ${compact ? "h-8 md:h-9" : "h-8 md:h-10"} items-center justify-center gap-1 md:gap-1.5 rounded-lg md:rounded-xl bg-[#128C7E]/12 text-[#128C7E] text-[10px] md:text-xs font-semibold hover:bg-[#128C7E]/20 active:scale-[0.98] transition`}
            >
              <FaWhatsapp className="h-3.5 w-3.5 text-[#25D366] shrink-0" />
              <span className="md:hidden">Chat</span>
              <span className="hidden md:inline">WhatsApp</span>
            </a>
            <a
              href={HOTEL.phoneHref}
              className={`inline-flex ${compact ? "h-8 md:h-9" : "h-8 md:h-10"} items-center justify-center gap-1 md:gap-1.5 rounded-lg md:rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] text-[#0B2239] text-[10px] md:text-xs font-semibold hover:border-[#0284C7] active:scale-[0.98] transition`}
            >
              <IoCall className="h-3 w-3 md:h-3.5 md:w-3.5 text-[#0284C7] shrink-0" />
              <span className="md:hidden">Call</span>
              <span className="hidden md:inline">Call Desk</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
