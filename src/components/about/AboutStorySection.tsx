"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCheck, FaStar } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";
import { HOTEL } from "@/data/hotel";
import {
  ClipRevealImage,
  ParallaxFrame,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { SlideInLeft } from "@/components/motion/MotionReveal";
import { SectionHeader } from "@/components/sections/SectionHeader";

const STORY_FACTS = [
  "Newly Constructed AC Rooms & Suites",
  "100 m (1–2 Min Walk) to Golden Beach",
  "On-Site Side Sea-View Dining Lounge",
  "Dedicated Front Car & Bike Parking",
];

export function AboutStorySection() {
  return (
    <section
      aria-labelledby="about-story-heading"
      className="bg-[#FAF8F4] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-story-heading"
          eyebrow="Our Story & Hospitality Identity"
          heading="Welcome to Shyam Beach Inn"
          subtitle="A newly constructed boutique hotel near New Marine Drive Road in Puri, Odisha — built for peaceful beachside relaxation and comfortable family travel."
        />

        {/* Balanced Two-Column Layout: Image Left + Story Content Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Authentic Property Photography */}
          <SlideInLeft className="lg:col-span-6 space-y-3.5 sm:space-y-4">
            <ClipRevealImage
              wipe="bottom"
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E7E1D6] bg-[#0B2239] shadow-sm"
            >
              <ParallaxFrame speed={5} className="h-full w-full">
                <Image
                  src="/images/rooms/deluxe-blue-gold-suite.jpg"
                  alt="Newly built Deluxe AC guest room with designer blue-and-gold marble wall and circular cove lighting at Shyam Beach Inn Puri"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 95vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </ParallaxFrame>
              <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0B2239]/92 px-3.5 py-1.5 text-xs font-semibold text-white border border-white/15 shadow-xs">
                <FaStar className="h-3.5 w-3.5 text-[#FBBC05]" aria-hidden="true" />
                <span>
                  {HOTEL.rating.value}★ Rated · {HOTEL.rating.count} Google Reviews
                </span>
              </div>
            </ClipRevealImage>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              <ClipRevealImage
                wipe="left"
                delay={0.08}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] bg-[#0B2239]/5 shadow-2xs"
              >
                <Image
                  src="/images/rooms/family-twin-double.jpg"
                  alt="Spacious 4-Bed Family AC Suite with twin double beds and warm ambient lighting at Shyam Beach Inn Puri"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </ClipRevealImage>

              <ClipRevealImage
                wipe="right"
                delay={0.14}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] bg-[#0B2239]/5 shadow-2xs"
              >
                <Image
                  src="/images/about/about-story-room.jpg"
                  alt="Newly constructed boutique coastal AC room with teak wood headboard, coastal teal cushions, and glass balcony doors at Shyam Beach Inn Puri"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </ClipRevealImage>
            </div>
          </SlideInLeft>

          {/* Right Column: Vertically Aligned Story & Verified Facts */}
          <Reveal direction="right" className="lg:col-span-6 space-y-5">
            <p className="text-xs sm:text-base text-[#12202E] leading-relaxed text-center lg:text-left">
              <strong className="text-[#0B2239]">Shyam Beach Inn</strong> is a newly constructed coastal hotel situated at{" "}
              <span className="font-medium text-[#0B2239]">
                C1, New Marine Drive Road, near Sagar Vihar in Baliapanda Housing Board Colony, Puri, Odisha
              </span>
              . Created for travellers who appreciate clean, modern spaces in a calm beachside neighborhood, our hotel places you just a 1–2 minute walk (~100 metres) from the shoreline of Golden Beach.
            </p>

            <p className="text-xs sm:text-base text-[#526273] leading-relaxed text-center lg:text-left">
              Whether you are visiting Puri for sacred darshan at Shree Jagannatha Temple, a peaceful coastal holiday with family, or a relaxing weekend getaway along the Bay of Bengal, our rooms combine contemporary marble-accent interiors, split air conditioning, in-room tea and coffee stations, and modern rain-shower bathrooms with warm, helpful front-office hospitality.
            </p>

            <p className="hidden sm:block text-sm sm:text-base text-[#526273] leading-relaxed text-center lg:text-left">
              Guests also enjoy freshly prepared meals and complimentary breakfast rate options in our bright dining lounge overlooking the coastal breeze, along with dedicated car and two-wheeler parking right outside our front gate.
            </p>

            <ul className="grid grid-cols-2 gap-2 sm:gap-2.5 pt-0.5">
              {STORY_FACTS.map((fact) => (
                <li
                  key={fact}
                  className="flex items-center gap-2 rounded-xl bg-white border border-[#E7E1D6] px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-[11px] sm:text-sm font-medium text-[#0B2239] shadow-2xs min-w-0"
                >
                  <span className="flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full bg-[#0F6D72]/12 text-[#0F6D72]">
                    <FaCheck className="h-2 w-2 sm:h-2.5 sm:w-2.5" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">{fact}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Centered CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <Link
            href="/rooms"
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <span>Explore Our Rooms</span>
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
