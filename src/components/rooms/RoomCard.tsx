"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CalendarCheck2,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { HOTEL, getWhatsAppUrl, type RoomCategory } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";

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
    `Hello Hotel Dreamland Puri, I'd like to inquire about booking the "${room.name}" (starting ₹${room.startingTariff}/night). Please share availability and tariff.`
  );

  return (
    <article
      id={room.slug}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-[#E7E1D6] shadow-xs hover:shadow-md transition"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B2239]/5">
        <Image
          src={activeSrc}
          alt={`${room.name} at Hotel Dreamland Puri`}
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3 bg-gradient-to-b from-black/45 to-transparent">
          <span className="rounded-full bg-[#0B2239]/85 backdrop-blur-xs px-3 py-1 text-[11px] font-semibold text-white">
            {room.statusBadge}
          </span>
          <span className="rounded-full bg-white/92 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-[#0B2239]">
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
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextImg}
              aria-label="Next room photo"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs hover:bg-black/70 transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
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

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F6D72]">
              {room.viewType}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0B2239] leading-snug">
              {room.name}
            </h3>
          </div>
          <div className="text-right shrink-0">
            <p className="text-[11px] text-[#526273]">From</p>
            <p className="text-lg font-bold text-[#0B2239]">
              ₹{room.startingTariff.toLocaleString("en-IN")}
            </p>
            <p className="text-[10px] text-[#526273]">/ night</p>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#526273]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-2.5 py-1 font-medium">
            <Users className="h-3.5 w-3.5 text-[#0F6D72]" />
            {room.occupancy}
          </span>
          <span className="rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-2.5 py-1 font-medium">
            {room.bedConfig}
          </span>
        </div>

        <p className="mt-3 text-sm text-[#526273] leading-relaxed">
          {room.description}
        </p>

        {!compact ? (
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#12202E]">
            {room.highlights.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[#0F6D72] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-5 space-y-2">
          <button
            type="button"
            onClick={() => openBookingSheet({ roomName: room.name })}
            className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-4 text-sm font-semibold text-white hover:bg-[#0F6D72] active:scale-[0.98] transition cursor-pointer"
          >
            <CalendarCheck2 className="h-4 w-4 text-[#C9973E]" />
            Book Direct Inquiry
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={whatsappRoomUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0F6D72]/10 text-[#0F6D72] text-xs font-semibold hover:bg-[#0F6D72]/20 active:scale-[0.98] transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <a
              href={HOTEL.phoneHref}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] text-[#0B2239] text-xs font-semibold hover:border-[#0B2239] active:scale-[0.98] transition"
            >
              <Phone className="h-3.5 w-3.5 text-[#C9973E]" />
              Call Desk
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
