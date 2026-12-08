"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCalendarCheck } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  EditorialHeadline,
  MagneticWrap,
  ParallaxFrame,
  Reveal,
} from "@/components/motion/MotionPrimitives";

interface CoastalCtaSectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
}

export function CoastalCtaSection({
  eyebrow = "Direct Hotel Reservations · Puri, Odisha",
  heading = "Your Comfortable Stay in Puri Awaits",
  description = "Experience a relaxing stay at Shyam Beach Inn and enjoy convenient access to the beautiful surroundings of Puri.",
  backgroundImage = "/images/cta/home-cta-deluxe-king-room.jpg",
  backgroundAlt = "Newly constructed Deluxe King AC room at Shyam Beach Inn Puri with warm teak headboard, coastal teal cushions, and twilight balcony view",
}: CoastalCtaSectionProps = {}) {
  const { openBookingSheet } = useBooking();

  return (
    <section
      aria-labelledby="coastal-cta-heading"
      className="relative w-full overflow-hidden bg-[#FAF8F4] text-white py-14 sm:py-22 md:py-28"
    >
      {/* HD Coastal Hospitality Background Image */}
      <div className="absolute inset-0">
        <ParallaxFrame speed={5} className="h-full w-full">
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
          />
        </ParallaxFrame>
      </div>

      {/* Center-Aligned Content & Mobile-Native Centered 2-Button Grid */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#C9973E]">
            {eyebrow}
          </p>

          <h2
            id="coastal-cta-heading"
            className="mt-2.5 sm:mt-3 font-display text-[28px] sm:text-4xl md:text-5xl font-bold leading-tight text-white"
          >
            <EditorialHeadline segments={[{ text: heading }]} />
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto my-4 sm:my-5 flex items-center justify-center gap-2"
          >
            <span className="h-[2px] w-10 sm:w-12 bg-[#C9973E]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C9973E]" />
            <span className="h-[2px] w-10 sm:w-12 bg-[#C9973E]" />
          </div>

          <p className="mx-auto max-w-2xl text-xs sm:text-base md:text-lg text-white/90 leading-relaxed">
            {description}
          </p>

          <div className="mt-7 sm:mt-8 mx-auto max-w-sm sm:max-w-none grid grid-cols-2 sm:flex items-center justify-center gap-2.5 sm:gap-3.5">
            <MagneticWrap className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => openBookingSheet()}
                className="w-full sm:min-w-[185px] inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#C9973E] px-3.5 sm:px-7 text-xs sm:text-sm font-bold text-[#0B2239] shadow-md hover:bg-[#d8a74e] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9973E] transition cursor-pointer touch-manipulation"
              >
                <FaCalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
                <span>Book Your Stay</span>
              </button>
            </MagneticWrap>

            <Link
              href="/contact"
              className="w-full sm:w-auto sm:min-w-[185px] inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-white px-3.5 sm:px-7 text-xs sm:text-sm font-bold text-[#0B2239] shadow-md hover:bg-[#FAF8F4] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition touch-manipulation"
            >
              <IoCall className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#0F6D72] shrink-0" aria-hidden="true" />
              <span>Contact Us</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
