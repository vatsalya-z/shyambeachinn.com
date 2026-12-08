"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  IoArrowForward,
  IoLocationSharp,
  IoOpenOutline,
  IoTimeOutline,
} from "react-icons/io5";
import { HOTEL, LANDMARKS } from "@/data/hotel";
import {
  HorizontalCardDeck,
  InteractiveCard,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function AboutExplorePuriSection() {
  return (
    <section
      aria-labelledby="about-explore-puri-heading"
      className="bg-[#FAF8F4] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-explore-puri-heading"
          eyebrow="Nearby Attractions & Verified Distances"
          heading="Explore the Beauty of Puri"
          subtitle="Plan your coastal walks, temple darshan, and local sightseeing with verified distances from Shyam Beach Inn on New Marine Drive Road."
        />

        <HorizontalCardDeck
          direction="alternate"
          stagger={0.07}
          className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6"
        >
          {LANDMARKS.map((landmark) => {
            const routeUrl = `https://www.google.com/maps/dir/?api=1&origin=${HOTEL.geo.lat},${HOTEL.geo.lng}&destination=${encodeURIComponent(`${landmark.name}, Odisha`)}`;

            return (
              <InteractiveCard
                key={landmark.name}
                className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-[#E7E1D6] shadow-2xs hover:border-[#0F6D72]/55 hover:shadow-lg transition"
              >
                <a
                  href={routeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View route from Shyam Beach Inn to ${landmark.name}`}
                  className="relative block aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#0B2239]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72]"
                >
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
                        className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#C9973E]"
                        aria-hidden="true"
                      />
                      {landmark.distance}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#0F6D72] shadow-2xs">
                      <IoTimeOutline className="h-3.5 w-3.5" aria-hidden="true" />
                      {landmark.travelTime}
                    </span>
                  </div>
                </a>

                <div className="flex flex-1 flex-col p-3 sm:p-5 lg:p-6">
                  <p className="sm:hidden text-[10px] font-semibold text-[#0F6D72]">
                    {landmark.travelTime}
                  </p>
                  <h3 className="mt-0.5 sm:mt-0 font-display text-base sm:text-xl lg:text-2xl font-bold text-[#0B2239] leading-snug">
                    <a
                      href={routeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0F6D72] transition"
                    >
                      {landmark.name}
                    </a>
                  </h3>

                  <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-[#526273] leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {landmark.description}
                  </p>

                  <div className="mt-auto pt-3 sm:pt-4">
                    <a
                      href={routeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#0F6D72] hover:text-[#0B2239] hover:underline transition"
                    >
                      <span>Google Maps</span>
                      <IoOpenOutline className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </InteractiveCard>
            );
          })}
        </HorizontalCardDeck>

        {/* Centered CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <span>Discover Puri</span>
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
