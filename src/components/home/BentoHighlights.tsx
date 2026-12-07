"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaStar, FaUmbrellaBeach } from "react-icons/fa";
import { IoArrowUp, IoLocationSharp, IoRestaurant } from "react-icons/io5";
import {
  AnimatedCounter,
  CenterFocusBand,
  ClipRevealImage,
  EditorialHeadline,
  HorizontalCardDeck,
  InteractiveCard,
  ParallaxFrame,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { HOTEL } from "@/data/hotel";

export function BentoHighlights() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 overflow-x-clip">
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 text-center md:text-left">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
            The Shyam Beach Inn Distinction
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0B2239] leading-tight">
            <EditorialHeadline
              segments={[
                { text: "Where Sacred Puri Meets the Quiet Bay" },
              ]}
            />
          </h2>
        </div>
        <Link
          href="/about"
          className="hidden md:inline-flex group/link items-center gap-1.5 text-sm font-semibold text-[#0F6D72] hover:text-[#0B2239] transition shrink-0"
        >
          Property Fact Sheet &amp; Amenities
          <IoArrowUp className="h-4 w-4 rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </Link>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* LEFT TALL VISUAL BENTO (5 cols) */}
        <Reveal direction="left" className="lg:col-span-5">
          <InteractiveCard className="group relative h-[320px] sm:h-[380px] lg:h-full lg:min-h-[410px] overflow-hidden rounded-3xl border border-[#E7E1D6] hover:border-[#C9973E]/60 hover:shadow-xl bg-[#0B2239]">
            <ClipRevealImage wipe="left" className="absolute inset-0">
              <ParallaxFrame speed={6} className="h-full w-full">
                <Image
                  src="/images/views/upper-window-sea-view.jpg"
                  alt="Panoramic view of Golden Beach and Bay of Bengal from Shyam Beach Inn Puri"
                  fill
                  sizes="(max-width: 1024px) 95vw, 42vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </ParallaxFrame>
            </ClipRevealImage>
            <div className="absolute inset-0 bg-gradient-to-t from-[#071829]/95 via-[#071829]/30 to-transparent pointer-events-none" />
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-[#0B2239]">
                <FaUmbrellaBeach className="h-3.5 w-3.5 text-[#0284C7]" />
                1–2 Min Walk to Golden Beach
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white space-y-1.5 transition-transform duration-500 group-hover:-translate-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C9973E]">
                C1, New Marine Drive Rd · Near Sagar Vihar
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                Peaceful Baliapanda Stay Steps From the Ocean
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Quiet coastal neighborhood just off New Marine Drive Road — minutes from Swargadwar and Shree Jagannatha Temple.
              </p>
            </div>
          </InteractiveCard>
        </Reveal>

        {/* RIGHT 7-COL STACK */}
        <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
          {/* TOP METRICS NAVY BANNER (Center-Focused Scrubbed Transition) */}
          <CenterFocusBand>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071829] via-[#0B2239] to-[#0E334F] p-5 sm:p-7 text-white border border-white/10 shadow-md">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#C9973E]/20 blur-2xl" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-wider text-white/65 flex items-center gap-1">
                    <FaStar className="h-3 w-3 text-[#FBBC05]" />
                    Google Rating
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#C9973E]">
                    <AnimatedCounter target={HOTEL.rating.value} decimals={1} />
                    <span className="text-base font-sans text-white/70">/5</span>
                  </p>
                  <p className="text-[11px] text-white/75">
                    <AnimatedCounter target={HOTEL.rating.count} /> Reviews
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-wider text-white/65 flex items-center gap-1">
                    <IoLocationSharp className="h-3 w-3 text-[#FF6B5B]" />
                    Jagannath Temple
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-white">
                    <AnimatedCounter target={3} />{" "}
                    <span className="text-base font-sans font-semibold text-[#5EEAD4]">km</span>
                  </p>
                  <p className="text-[11px] text-white/75">10–12 min auto</p>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-wider text-white/65">
                    Puri Railway Stn
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-white">
                    <AnimatedCounter target={5} />{" "}
                    <span className="text-base font-sans font-semibold text-[#5EEAD4]">km</span>
                  </p>
                  <p className="text-[11px] text-white/75">15 min drive</p>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-wider text-white/65">
                    Direct Rooms
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#E7B75F]">
                    <AnimatedCounter target={2037} prefix="₹" />
                  </p>
                  <p className="text-[11px] text-white/75">Free Breakfast Plans</p>
                </div>
              </div>
            </div>
          </CenterFocusBand>

          {/* BOTTOM TWO VISUAL TILES (Converging Horizontal Card Deck) */}
          <HorizontalCardDeck
            direction="converge"
            stagger={0.11}
            className="grid grid-cols-2 gap-2.5 sm:gap-4 md:gap-5 flex-1"
          >
            <InteractiveCard className="group relative h-[195px] sm:h-[220px] md:h-full md:min-h-[215px] overflow-hidden rounded-2xl md:rounded-3xl border border-[#E7E1D6] hover:border-[#C9973E]/60 hover:shadow-xl bg-[#0B2239]">
              <Image
                src="/images/views/dining-sea-view.jpg"
                alt="Side sea-view dining lounge at Shyam Beach Inn Puri"
                fill
                sizes="(max-width: 768px) 46vw, 28vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071829]/92 via-[#071829]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-5 text-white transition-transform duration-500 group-hover:-translate-y-1">
                <span className="inline-flex items-center gap-1 text-[9px] md:text-[10px] font-semibold uppercase tracking-wider text-[#C9973E]">
                  <IoRestaurant className="h-3 w-3 text-[#FDBA74] shrink-0" />
                  <span className="truncate">Sea-View Dining Lounge</span>
                </span>
                <h3 className="mt-0.5 font-display text-base sm:text-xl md:text-2xl font-bold leading-tight">
                  Breakfast &amp; Fresh Meals
                </h3>
                <p className="mt-1 text-[11px] md:text-xs text-white/80 line-clamp-2 md:line-clamp-none">
                  Side beach views, breakfast buffet &amp; hygienic homestyle food
                </p>
              </div>
            </InteractiveCard>

            <InteractiveCard className="group relative h-[195px] sm:h-[220px] md:h-full md:min-h-[215px] overflow-hidden rounded-2xl md:rounded-3xl border border-[#E7E1D6] hover:border-[#C9973E]/60 hover:shadow-xl bg-[#0B2239]">
              <Image
                src="/images/exterior/balcony-night-lounge.jpg"
                alt="Glass-railing balcony seating and evening lounge at Shyam Beach Inn Puri"
                fill
                sizes="(max-width: 768px) 46vw, 28vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071829]/92 via-[#071829]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-5 text-white transition-transform duration-500 group-hover:-translate-y-1">
                <span className="inline-block text-[9px] md:text-[10px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                  Newly Constructed
                </span>
                <h3 className="mt-0.5 font-display text-base sm:text-xl md:text-2xl font-bold leading-tight">
                  Glass Balconies &amp; Lounges
                </h3>
                <p className="mt-1 text-[11px] md:text-xs text-white/80 line-clamp-2 md:line-clamp-none">
                  Outdoor balcony seating, LED cove ceilings &amp; front parking
                </p>
              </div>
            </InteractiveCard>
          </HorizontalCardDeck>
        </div>
      </div>

      {/* Mobile Centered Action Button Below Bento Section */}
      <div className="mt-6 flex justify-center md:hidden">
        <Link
          href="/about"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#E7E1D6] px-5 py-2.5 text-xs font-semibold text-[#0F6D72] shadow-xs active:scale-95 transition"
        >
          Property Fact Sheet &amp; Amenities
          <IoArrowUp className="h-4 w-4 rotate-45" />
        </Link>
      </div>
    </section>
  );
}
