"use client";

import React from "react";
import {
  FaBed,
  FaCar,
  FaCheckCircle,
  FaConciergeBell,
  FaUmbrellaBeach,
  FaUsers,
} from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  HorizontalCardDeck,
  InteractiveCard,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

const HOSPITALITY_PILLARS = [
  {
    title: "Comfortable Accommodation",
    description:
      "Newly constructed AC guest rooms featuring designer blue-and-gold marble accent walls, circular LED cove ceilings, cushioned headboards, and loveseat seating.",
    icon: FaBed,
  },
  {
    title: "Convenient Location",
    description:
      "Positioned at C1, New Marine Drive Road near Sagar Vihar in Baliapanda — offering a serene 1–2 minute walk (~100 m) to Golden Beach and quick auto access across Puri.",
    icon: FaUmbrellaBeach,
  },
  {
    title: "Essential Guest Amenities",
    description:
      "Every room includes split air conditioning, a ceiling fan, flat-screen TV, wardrobe, electric tea/coffee kettle console, packaged drinking water, and lift access.",
    icon: FaConciergeBell,
  },
  {
    title: "Clean & Well-Maintained Spaces",
    description:
      "Spotless tiled floors, crisp fresh linens, modern rain-shower en-suite bathrooms, and attentive daily housekeeping praised across 66 verified Google reviews.",
    icon: FaCheckCircle,
  },
  {
    title: "Family-Friendly Environment",
    description:
      "Calm, welcoming ambiance with Triple Family AC Rooms (3-Bed) and spacious 4-Bed Twin-Double Family Suites designed for families and temple pilgrims.",
    icon: FaUsers,
  },
  {
    title: "Guest Convenience",
    description:
      "Dedicated car and bike parking right in front of the hotel, an on-site dining lounge with side beach views and breakfast plans, plus 24/7 front-office support.",
    icon: FaCar,
  },
];

export function AboutHospitalitySection() {
  const { openBookingSheet } = useBooking();

  return (
    <section
      aria-labelledby="about-hospitality-heading"
      className="bg-white border-y border-[#E7E1D6] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-hospitality-heading"
          eyebrow="What Makes Us Special"
          heading="Hospitality That Makes Your Stay Comfortable"
          subtitle="Thoughtful facilities, genuine cleanliness, and polite personal service designed around a worry-free stay in Puri."
        />

        <HorizontalCardDeck
          direction="alternate"
          stagger={0.065}
          className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6"
        >
          {HOSPITALITY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <InteractiveCard
                key={item.title}
                className="flex h-full min-w-0 flex-col rounded-2xl sm:rounded-3xl bg-[#FAF8F4] border border-[#E7E1D6] p-3.5 sm:p-6 lg:p-7 shadow-2xs hover:border-[#0F6D72]/55 hover:bg-white hover:shadow-md transition"
              >
                <div className="flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[#0B2239] text-[#C9973E] shadow-xs">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-3 sm:mt-5 font-display text-base sm:text-xl lg:text-2xl font-bold text-[#0B2239] leading-snug">
                  {item.title}
                </h3>

                <p className="mt-1.5 sm:mt-2.5 text-[11px] sm:text-sm text-[#526273] leading-relaxed line-clamp-4 sm:line-clamp-none">
                  {item.description}
                </p>
              </InteractiveCard>
            );
          })}
        </HorizontalCardDeck>

        {/* Centered CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => openBookingSheet()}
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer touch-manipulation"
          >
            <span>Enquire With Our Front Desk</span>
            <IoArrowForward
              className="h-4 w-4 text-[#C9973E] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
