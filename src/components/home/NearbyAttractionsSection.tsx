"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IoArrowForward, IoLocationSharp, IoTimeOutline } from "react-icons/io5";
import { LANDMARKS } from "@/data/hotel";
import {
  HorizontalCardDeck,
  InteractiveCard,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function NearbyAttractionsSection() {
  return (
    <section
      aria-labelledby="nearby-attractions-heading"
      className="bg-[#FAF8F4] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="nearby-attractions-heading"
          eyebrow="Prime Coastal Connectivity · Baliapanda, Puri"
          heading="Location & Nearby Attractions"
          subtitle="Positioned at C1, New Marine Drive Road near Sagar Vihar, Shyam Beach Inn places you steps from Golden Beach while keeping Shree Jagannatha Temple and major Puri transit hubs within quick reach."
        />

        {/* Mobile-Native 2x3 Attraction Cards Grid -> Desktop 3x2 Grid */}
        <HorizontalCardDeck
          direction="alternate"
          stagger={0.07}
          className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6"
        >
          {LANDMARKS.map((landmark) => (
            <InteractiveCard
              key={landmark.name}
              className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-[#E7E1D6] shadow-2xs hover:border-[#0F6D72]/55 hover:shadow-lg transition"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#0B2239]/5">
                <Image
                  src={landmark.image}
                  alt={landmark.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 48vw, 32vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2 sm:p-3 pointer-events-none">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0B2239]/92 px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold text-white border border-white/15">
                    <IoLocationSharp
                      className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#C9973E] shrink-0"
                      aria-hidden="true"
                    />
                    {landmark.distance}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#0F6D72] shadow-2xs">
                    <IoTimeOutline className="h-3.5 w-3.5" aria-hidden="true" />
                    {landmark.travelTime}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-3 sm:p-5 lg:p-6">
                <p className="sm:hidden text-[10px] font-semibold text-[#0F6D72]">
                  {landmark.travelTime}
                </p>
                <h3 className="mt-0.5 sm:mt-0 font-display text-base sm:text-xl lg:text-2xl font-bold text-[#0B2239] leading-snug">
                  {landmark.name}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-[#526273] leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {landmark.description}
                </p>
              </div>
            </InteractiveCard>
          ))}
        </HorizontalCardDeck>

        {/* Centered Section CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <span>Explore Travel &amp; Directions Guide</span>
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
