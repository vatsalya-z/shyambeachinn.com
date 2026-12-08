"use client";

import React from "react";
import Image from "next/image";
import { FaCalendarCheck, FaCheck } from "react-icons/fa";
import { AMENITIES, HOTEL } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  ClipRevealImage,
  ParallaxFrame,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

const PRIORITY_REASONS = [
  "Convenient Baliapanda address on New Marine Drive Road, ~100 m from Golden Beach",
  "Newly constructed AC rooms and 3/4-bed family suites with spotless housekeeping",
  "On-site dining lounge with side beach views, fresh meals, and free breakfast options",
  "Easy auto-rickshaw and cab access to Swargadwar (2.2 km) & Jagannath Temple (3.2 km)",
  "Dedicated front car & bike parking, lift access, and transparent direct room booking",
];

export function AboutWhyChooseUsSection() {
  const { openBookingSheet } = useBooking();

  return (
    <section
      aria-labelledby="about-priority-heading"
      className="bg-[#FAF8F4] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-priority-heading"
          eyebrow="Why Guests Choose Us"
          heading="Your Stay, Our Priority"
          subtitle="Clear policies, practical coastal comforts, and attentive front-office care from arrival to check-out."
        />

        {/* Balanced Two-Column Layout: Image & Fact Card Left + Content Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Authentic Room Visual + Verified Policies Card */}
          <div className="lg:col-span-6 space-y-4">
            <ClipRevealImage
              wipe="bottom"
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E7E1D6] bg-[#0B2239] shadow-sm"
            >
              <ParallaxFrame speed={5} className="h-full w-full">
                <Image
                  src="/images/rooms/deluxe-blue-gold-suite.jpg"
                  alt="Executive Deluxe AC Room with recessed LED cove lighting and plush bedding at Shyam Beach Inn Puri"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 95vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </ParallaxFrame>
            </ClipRevealImage>

            <div className="rounded-3xl bg-white border border-[#E7E1D6] p-5 sm:p-6 shadow-2xs">
              <h3 className="font-display text-xl font-bold text-[#0B2239] mb-3">
                Key Stay Timings &amp; Verified Policies
              </h3>
              <dl className="divide-y divide-[#E7E1D6] text-xs sm:text-sm">
                {AMENITIES.transparentPolicies.slice(0, 4).map((row) => (
                  <div
                    key={row.label}
                    className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1"
                  >
                    <dt className="font-semibold text-[#0B2239]">{row.label}</dt>
                    <dd className="text-[#526273] sm:text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Concise Meaningful Guest Benefits */}
          <Reveal direction="right" className="lg:col-span-6 space-y-5">
            <p className="text-xs sm:text-base text-[#12202E] leading-relaxed text-center lg:text-left">
              At <strong className="text-[#0B2239]">{HOTEL.name}</strong>, we focus on the essentials that matter most during a Puri trip: a clean, restful room, courteous front-desk guidance, hygienic meals, and effortless movement between the beach and Shree Jagannatha Temple.
            </p>

            <p className="text-xs sm:text-base text-[#526273] leading-relaxed text-center lg:text-left">
              Every stay is supported by transparent policies and direct front-office communication at{" "}
              <a
                href={HOTEL.phoneHref}
                className="font-semibold text-[#0F6D72] hover:underline"
              >
                {HOTEL.phoneDisplay}
              </a>
              , helping families, couples, and group travellers plan arrivals, parking, and room preferences with confidence.
            </p>

            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-2.5 pt-1">
              {PRIORITY_REASONS.map((reason, idx) => (
                <li
                  key={reason}
                  className={`flex items-start gap-2 sm:gap-3 rounded-2xl bg-white border border-[#E7E1D6] px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-sm text-[#12202E] shadow-2xs min-w-0 ${
                    idx === PRIORITY_REASONS.length - 1 ? "col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <span className="mt-0.5 flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full bg-[#0F6D72]/12 text-[#0F6D72]">
                    <FaCheck className="h-2 w-2 sm:h-2.5 sm:w-2.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{reason}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Centered CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => openBookingSheet()}
            className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer touch-manipulation"
          >
            <FaCalendarCheck className="h-4 w-4 text-[#C9973E]" aria-hidden="true" />
            <span>Plan Your Stay</span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
