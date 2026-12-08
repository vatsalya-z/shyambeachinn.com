"use client";

import React from "react";
import Link from "next/link";
import {
  FaBed,
  FaCar,
  FaCheckCircle,
  FaUmbrellaBeach,
  FaUsers,
} from "react-icons/fa";
import { IoArrowForward, IoRestaurant } from "react-icons/io5";
import {
  HorizontalCardDeck,
  InteractiveCard,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

const WHY_CHOOSE_FEATURES = [
  {
    title: "Convenient Beach Location",
    description:
      "Located at C1, New Marine Drive Road near Sagar Vihar — enjoy a peaceful 1–2 minute stroll (~100 m) onto clean Golden Beach.",
    icon: FaUmbrellaBeach,
  },
  {
    title: "Comfortable AC Stay",
    description:
      "Newly constructed rooms featuring blue-gold marble accent walls, recessed LED cove lighting, split AC, and flat-screen TVs.",
    icon: FaBed,
  },
  {
    title: "Spotless Clean Rooms",
    description:
      "Crisp white bed linens, modern rain-shower tiled bathrooms, and fresh bath towels praised across 4.9★ Google reviews.",
    icon: FaCheckCircle,
  },
  {
    title: "Family-Friendly Suites",
    description:
      "Deluxe King rooms, glass-railing Balcony rooms, 3-Bed Triple rooms, and 4-Bed Twin-Double Family Suites for temple trips.",
    icon: FaUsers,
  },
  {
    title: "Front Parking Facility",
    description:
      "Dedicated car and bike parking right in front of the hotel gate for smooth road trips from Bhubaneswar and across Odisha.",
    icon: FaCar,
  },
  {
    title: "Sea-View Dining & Kettle",
    description:
      "Bright on-site dining lounge with side beach views, complimentary breakfast options, lift access, and in-room tea kettle trays.",
    icon: IoRestaurant,
  },
];

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-white border-y border-[#E7E1D6] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="why-choose-heading"
          eyebrow="Verified Facilities & Advantages"
          heading="Why Choose Shyam Beach Inn"
          subtitle="Thoughtful coastal comforts, honest facilities, and attentive front-office hospitality for families, couples, and pilgrims visiting Puri, Odisha."
        />

        {/* Mobile-Native 2-Column Grid -> Desktop 3-Column Grid */}
        <HorizontalCardDeck
          direction="alternate"
          stagger={0.065}
          className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6"
        >
          {WHY_CHOOSE_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <InteractiveCard
                key={feature.title}
                className="h-full rounded-2xl sm:rounded-3xl bg-[#FAF8F4] border border-[#E7E1D6] p-3.5 sm:p-6 lg:p-7 shadow-2xs hover:border-[#0F6D72]/55 hover:bg-white hover:shadow-md transition min-w-0"
              >
                <div className="flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[#0B2239] text-[#C9973E] shadow-xs">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-3 sm:mt-5 font-display text-base sm:text-xl lg:text-2xl font-bold text-[#0B2239] leading-snug">
                  {feature.title}
                </h3>

                <p className="mt-1.5 sm:mt-2.5 text-[11px] sm:text-sm text-[#526273] leading-relaxed line-clamp-4 sm:line-clamp-none">
                  {feature.description}
                </p>
              </InteractiveCard>
            );
          })}
        </HorizontalCardDeck>

        {/* Centered Section CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <Link
            href="/about"
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <span>View All Facilities &amp; Policies</span>
            <IoArrowForward
              className="h-4 w-4 text-[#C9973E] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
