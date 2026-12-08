"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCalendarCheck, FaCheck, FaUsers } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";
import { ROOMS, type RoomCategory } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  InteractiveCard,
  Reveal,
  StaggerContainer,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

const FEATURED_ROOM_SLUGS = [
  "deluxe-king-marble-room",
  "executive-balcony-deluxe",
  "quad-family-twin-double-suite",
];

const FEATURED_ROOMS: RoomCategory[] = FEATURED_ROOM_SLUGS.map((slug) =>
  ROOMS.find((room) => room.slug === slug)
).filter((room): room is RoomCategory => Boolean(room));

export function AboutRoomsSection() {
  const { openBookingSheet } = useBooking();

  return (
    <section
      aria-labelledby="about-rooms-heading"
      className="bg-[#FAF8F4] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-rooms-heading"
          eyebrow="Our Rooms & Accommodation"
          heading="Comfortable Spaces for Every Stay"
          subtitle="Explore our featured AC room and family suite categories at Shyam Beach Inn Puri — each represented with authentic room photography and actual guest facilities."
        />

        {/* Mobile-Native 2-Col Grid (2 + 1 Full-Span) -> Desktop 3-Col Grid */}
        <StaggerContainer
          stagger={0.075}
          className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6"
        >
          {FEATURED_ROOMS.map((room, idx) => {
            const spanClass =
              idx === 2
                ? "col-span-2 sm:w-[calc(50%-0.625rem)] sm:mx-auto lg:col-span-1 lg:w-full lg:mx-0"
                : "";

            return (
              <InteractiveCard
                key={room.slug}
                className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-[#E7E1D6] shadow-2xs hover:border-[#C9973E]/60 hover:shadow-lg transition ${spanClass}`}
              >
                <Link
                  href={`/rooms#${room.slug}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#0B2239]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72]"
                >
                  <Image
                    src={room.images[0]}
                    alt={`${room.name} interior at Shyam Beach Inn Puri`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 48vw, 32vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2 sm:p-3 pointer-events-none">
                    <span className="rounded-full bg-[#0B2239]/90 px-2 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-[11px] font-semibold text-white border border-white/15 truncate max-w-[62%]">
                      {room.statusBadge}
                    </span>
                    <span className="rounded-full bg-white/95 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[11px] font-bold text-[#0B2239] shadow-2xs shrink-0">
                      ₹{room.startingTariff.toLocaleString("en-IN")}/nt
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-3 sm:p-5 lg:p-6">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-[#526273]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-2 sm:px-2.5 py-0.5 sm:py-1 font-medium text-[#0B2239]">
                      <FaUsers className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#0F6D72]" aria-hidden="true" />
                      {room.occupancy}
                    </span>
                    <span className="hidden sm:inline-block rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-2.5 py-1 font-medium text-[#526273]">
                      {room.bedConfig}
                    </span>
                  </div>

                  <h3 className="mt-2 sm:mt-3 font-display text-base sm:text-xl lg:text-2xl font-bold text-[#0B2239] leading-snug line-clamp-2">
                    <Link
                      href={`/rooms#${room.slug}`}
                      className="hover:text-[#0F6D72] transition"
                    >
                      {room.name}
                    </Link>
                  </h3>

                  <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-[#526273] leading-relaxed line-clamp-2 sm:line-clamp-3">
                    {room.description}
                  </p>

                  <ul className="hidden md:block mt-4 space-y-1.5 text-xs text-[#12202E]">
                    {room.highlights.slice(0, 4).map((facility) => (
                      <li key={facility} className="flex items-start gap-2">
                        <FaCheck
                          className="h-3 w-3 mt-0.5 text-[#0F6D72] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{facility}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-3 sm:pt-5 flex items-center gap-1.5 sm:gap-2.5">
                    <Link
                      href={`/rooms#${room.slug}`}
                      className="flex-1 inline-flex h-9 sm:h-10 items-center justify-center rounded-xl bg-[#FAF8F4] border border-[#E7E1D6] px-2 sm:px-3.5 text-[10px] sm:text-xs font-semibold text-[#0B2239] hover:border-[#0F6D72] hover:text-[#0F6D72] transition"
                    >
                      Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => openBookingSheet({ roomName: room.name })}
                      className="flex-1 inline-flex h-9 sm:h-10 items-center justify-center gap-1 sm:gap-1.5 rounded-xl bg-[#0B2239] px-2 sm:px-3.5 text-[10px] sm:text-xs font-semibold text-white hover:bg-[#0F6D72] transition cursor-pointer touch-manipulation"
                    >
                      <FaCalendarCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#C9973E]" aria-hidden="true" />
                      <span>Enquire</span>
                    </button>
                  </div>
                </div>
              </InteractiveCard>
            );
          })}
        </StaggerContainer>

        {/* Centered Dual CTAs */}
        <Reveal className="mt-8 md:mt-12 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          <Link
            href="/rooms"
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-5 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <span>View All Rooms</span>
            <IoArrowForward
              className="h-4 w-4 text-[#C9973E] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => openBookingSheet()}
            className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-white border border-[#0B2239]/20 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-[#0B2239] shadow-2xs hover:border-[#0F6D72] hover:text-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer touch-manipulation"
          >
            <FaCalendarCheck className="h-4 w-4 text-[#0F6D72]" aria-hidden="true" />
            <span>Enquire Now</span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
