"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCheck, FaStar } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";
import { HOTEL } from "@/data/hotel";
import {
  AnimatedCounter,
  ClipRevealImage,
  ParallaxFrame,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { SlideInLeft } from "@/components/motion/MotionReveal";
import { SectionHeader } from "@/components/sections/SectionHeader";

const ABOUT_HIGHLIGHTS = [
  "100 m Walk to Golden Beach",
  "Spotless Newly Built AC Rooms",
  "Sea-View Dining & Breakfast",
  "Front Car & Bike Parking",
];

export function AboutHotelSection() {
  return (
    <section
      aria-labelledby="about-hotel-heading"
      className="bg-[#FAF8F4] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-hotel-heading"
          eyebrow="Boutique Coastal Stay · Puri, Odisha"
          heading="About Shyam Beach Inn"
          subtitle="A newly constructed hotel on New Marine Drive Road near Golden Beach, combining spotless contemporary interiors with warm, family-friendly Puri hospitality."
        />

        {/* Balanced Two-Column Layout: Image Showcase + Hotel Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Column: Authentic Property Photography (16:10 + 2-Col Mobile Native Grid) */}
          <SlideInLeft className="lg:col-span-6 space-y-2.5 sm:space-y-4">
            <ClipRevealImage
              wipe="bottom"
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E7E1D6] bg-[#0B2239] shadow-sm"
            >
              <ParallaxFrame speed={5} className="h-full w-full">
                <Image
                  src="/images/exterior/night-facade-signboard.jpg"
                  alt="Shyam Beach Inn illuminated evening exterior facade on New Marine Drive Road, Puri"
                  fill
                  sizes="(max-width: 1024px) 95vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </ParallaxFrame>
              <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0B2239]/92 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-xs font-semibold text-white border border-white/15 shadow-xs">
                <FaStar className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#FBBC05]" aria-hidden="true" />
                <span>
                  {HOTEL.rating.value}★ Rated · {HOTEL.rating.count} Google Reviews
                </span>
              </div>
            </ClipRevealImage>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <ClipRevealImage
                wipe="left"
                delay={0.08}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] bg-[#0B2239]/5 shadow-2xs"
              >
                <Image
                  src="/images/about/shyam_beach_inn_about_hero.jpg"
                  alt="Warm marble reception lobby and guest lounge at Shyam Beach Inn Puri"
                  fill
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-[#0B2239]/90 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium text-white">
                  Reception &amp; Lounge
                </span>
              </ClipRevealImage>

              <ClipRevealImage
                wipe="right"
                delay={0.14}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] bg-[#0B2239]/5 shadow-2xs"
              >
                <Image
                  src="/images/rooms/deluxe-king-lounge.jpg"
                  alt="Newly constructed Deluxe King AC room with marble accent wall at Shyam Beach Inn"
                  fill
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-[#0B2239]/90 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium text-white">
                  Spotless AC Rooms
                </span>
              </ClipRevealImage>
            </div>
          </SlideInLeft>

          {/* Right Column: Hotel Introduction, 2x2 Highlights Grid & 2x2 Metrics Grid */}
          <Reveal direction="right" className="lg:col-span-6 space-y-4 sm:space-y-5">
            <p className="text-xs sm:text-base text-[#12202E] leading-relaxed text-center lg:text-left">
              Welcome to <strong className="text-[#0B2239]">Shyam Beach Inn, Puri</strong> — a newly built boutique coastal hotel situated at{" "}
              <span className="font-medium text-[#0B2239]">
                C1, New Marine Drive Road, near Sagar Vihar in Baliapanda Housing Board Colony
              </span>
              . Just 100 metres from Golden Beach, our property offers peaceful seaside accommodation in Puri while keeping Swargadwar and Shree Jagannatha Temple effortlessly accessible.
            </p>

            <p className="text-xs sm:text-base text-[#526273] leading-relaxed text-center lg:text-left">
              Every guest room features designer marble accent walls, circular LED cove lighting, split air conditioning, flat-screen TVs, electric tea and coffee kettle trays, and sparkling rain-shower bathrooms — backed by attentive front-office hospitality and an on-site sea-view dining lounge.
            </p>

            {/* Mobile-Native 2x2 Highlights Grid */}
            <ul className="grid grid-cols-2 gap-2 sm:gap-2.5 pt-0.5">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-xl bg-white border border-[#E7E1D6] px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-[11px] sm:text-sm font-medium text-[#0B2239] shadow-2xs min-w-0"
                >
                  <span className="flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full bg-[#0F6D72]/12 text-[#0F6D72]">
                    <FaCheck className="h-2 w-2 sm:h-2.5 sm:w-2.5" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            {/* Mobile-Native 2x2 / Desktop 4-Col Solid Navy Metrics Grid (No Gradients) */}
            <div className="rounded-2xl bg-[#0B2239] p-3.5 sm:p-5 text-white border border-[#0B2239] shadow-sm">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center sm:text-left">
                <div className="rounded-xl bg-white/6 sm:bg-transparent p-2.5 sm:p-0">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-white/70">
                    Google Rating
                  </p>
                  <p className="mt-0.5 font-display text-2xl sm:text-3xl font-bold text-[#C9973E]">
                    <AnimatedCounter target={HOTEL.rating.value} decimals={1} />
                    <span className="text-xs sm:text-sm font-sans text-white/75">/5</span>
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-white/75">
                    {HOTEL.rating.count} Verified Reviews
                  </p>
                </div>

                <div className="rounded-xl bg-white/6 sm:bg-transparent p-2.5 sm:p-0">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-white/70">
                    Golden Beach
                  </p>
                  <p className="mt-0.5 font-display text-2xl sm:text-3xl font-bold text-white">
                    <AnimatedCounter target={100} />{" "}
                    <span className="text-xs sm:text-sm font-sans font-semibold text-[#C9973E]">
                      m
                    </span>
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-white/75">1–2 Min Walk</p>
                </div>

                <div className="rounded-xl bg-white/6 sm:bg-transparent p-2.5 sm:p-0">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-white/70">
                    Jagannath Temple
                  </p>
                  <p className="mt-0.5 font-display text-2xl sm:text-3xl font-bold text-white">
                    <AnimatedCounter target={3.2} decimals={1} />{" "}
                    <span className="text-xs sm:text-sm font-sans font-semibold text-[#C9973E]">
                      km
                    </span>
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-white/75">10–12 Min Auto</p>
                </div>

                <div className="rounded-xl bg-white/6 sm:bg-transparent p-2.5 sm:p-0">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-white/70">
                    Direct Tariff
                  </p>
                  <p className="mt-0.5 font-display text-2xl sm:text-3xl font-bold text-[#C9973E]">
                    <AnimatedCounter target={HOTEL.startingPrice} prefix="₹" />
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-white/75">Starting / Night</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Centered Section CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <Link
            href="/about"
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <span>Explore Our Hotel</span>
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
