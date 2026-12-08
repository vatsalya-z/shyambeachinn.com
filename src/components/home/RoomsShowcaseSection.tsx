"use client";

import React from "react";
import Link from "next/link";
import { FaCalendarCheck } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";
import { ROOMS, type RoomCategory } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  Reveal,
  StaggerContainer,
} from "@/components/motion/MotionPrimitives";
import { RoomCard } from "@/components/rooms/RoomCard";
import { SectionHeader } from "@/components/sections/SectionHeader";

const FEATURED_ROOM_SLUGS = [
  "deluxe-king-marble-room",
  "executive-balcony-deluxe",
  "quad-family-twin-double-suite",
];

const FEATURED_ROOMS: RoomCategory[] = FEATURED_ROOM_SLUGS.map((slug) =>
  ROOMS.find((room) => room.slug === slug)
).filter((room): room is RoomCategory => Boolean(room));

export function RoomsShowcaseSection() {
  const { openBookingSheet } = useBooking();

  return (
    <section
      aria-labelledby="rooms-showcase-heading"
      className="bg-[#FAF8F4] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="rooms-showcase-heading"
          eyebrow="Newly Constructed AC Rooms & Suites"
          heading="Our Rooms & Accommodation"
          subtitle="Explore our featured AC room and family suite categories at Shyam Beach Inn Puri — starting from ₹2,037/night with spotless interiors, electric kettle stations, and complimentary breakfast rate options."
        />

        {/* Mobile-Native 2-Column Grid (2 + 1 Full-Span Family Suite on Mobile, 3-Col on Desktop) */}
        <StaggerContainer
          stagger={0.075}
          className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6"
        >
          {FEATURED_ROOMS.map((room, idx) => (
            <div
              key={room.slug}
              className={`flex min-w-0 ${
                idx === 2
                  ? "col-span-2 sm:w-[calc(50%-0.625rem)] sm:mx-auto lg:col-span-1 lg:w-full lg:mx-0"
                  : ""
              }`}
            >
              <RoomCard room={room} />
            </div>
          ))}
        </StaggerContainer>

        {/* Centered Section CTA Buttons */}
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
            <FaCalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#0F6D72]" aria-hidden="true" />
            <span>Enquire Now</span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
