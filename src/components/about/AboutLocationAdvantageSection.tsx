"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IoArrowForward, IoLocationSharp, IoNavigate } from "react-icons/io5";
import { HOTEL } from "@/data/hotel";
import {
  ClipRevealImage,
  ParallaxFrame,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { SlideInRight } from "@/components/motion/MotionReveal";
import { SectionHeader } from "@/components/sections/SectionHeader";

const LOCATION_HIGHLIGHTS = [
  {
    place: "Golden Beach (Puri Sea Beach)",
    detail: "Approx. 100 m · 1–2 min walk from New Marine Drive Road",
  },
  {
    place: "Puri Lighthouse (Baliapanda)",
    detail: "Approx. 450 m · 5 min coastal walk",
  },
  {
    place: "Swargadwar Beach & Evening Market",
    detail: "Approx. 2.2 km · 6–8 min auto-rickshaw ride",
  },
  {
    place: "Shree Jagannatha Temple, Puri",
    detail: "Approx. 3.2 km · 10–12 min auto-rickshaw ride",
  },
];

export function AboutLocationAdvantageSection() {
  return (
    <section
      aria-labelledby="about-location-heading"
      className="bg-white border-y border-[#E7E1D6] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-location-heading"
          eyebrow="New Marine Drive Road · Baliapanda, Puri"
          heading="Stay Close to the Beauty of Puri"
          subtitle="A calm, well-connected coastal address near Sagar Vihar that pairs peaceful beach access with smooth road links across Puri."
        />

        {/* Balanced Two-Column Layout (Alternated: Content Left + Coastal Visual Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Verified Location Narrative */}
          <Reveal direction="left" className="lg:col-span-6 space-y-5 order-2 lg:order-1">
            <p className="text-xs sm:text-base text-[#12202E] leading-relaxed text-center lg:text-left">
              Located at <strong className="text-[#0B2239]">C1, New Marine Drive Road, near Sagar Vihar in Baliapanda Housing Board Colony, Puri – 752001</strong>, Shyam Beach Inn sits in one of Puri&apos;s cleaner and quieter coastal pockets away from congested market traffic.
            </p>

            <p className="text-xs sm:text-base text-[#526273] leading-relaxed text-center lg:text-left">
              From our front gate, guests can step onto the open sands of Golden Beach in roughly 100 metres (a 1–2 minute walk), enjoy breezy evening walks toward Puri Lighthouse (450 m), and take direct auto-rickshaws or cabs along New Marine Drive Road to Swargadwar Beach (2.2 km), Shree Jagannatha Temple (3.2 km), and Puri Railway Station (5.2 km).
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1">
              {LOCATION_HIGHLIGHTS.map((row) => (
                <div
                  key={row.place}
                  className="rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-3 sm:p-4 min-w-0"
                >
                  <p className="flex items-start gap-1.5 text-[11px] sm:text-sm font-bold text-[#0B2239] leading-snug">
                    <IoLocationSharp
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#0F6D72] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{row.place}</span>
                  </p>
                  <p className="mt-1 text-[10px] sm:text-xs text-[#526273] leading-relaxed">
                    {row.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#0B2239] p-4 text-xs sm:text-sm text-white/90 flex flex-wrap items-center justify-between gap-3">
              <span>
                <strong className="text-[#C9973E]">Google Maps Plus Code:</strong>{" "}
                {HOTEL.address.plusCode}
              </span>
              <a
                href={HOTEL.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#C9973E] hover:underline"
              >
                <IoNavigate className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Direct GPS Route</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: High-Quality Coastal Surroundings Photography */}
          <SlideInRight className="lg:col-span-6 space-y-3.5 sm:space-y-4 order-1 lg:order-2">
            <ClipRevealImage
              wipe="bottom"
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E7E1D6] bg-[#0B2239] shadow-sm"
            >
              <ParallaxFrame speed={5} className="h-full w-full">
                <Image
                  src="/images/attractions/golden-beach-puri.jpg"
                  alt="Golden Beach shoreline and Bay of Bengal waves near New Marine Drive Road in Puri, Odisha"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 95vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </ParallaxFrame>
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-[#0B2239]/90 px-3.5 py-1 text-xs font-semibold text-white border border-white/15">
                Golden Beach · ~100 m From Shyam Beach Inn
              </span>
            </ClipRevealImage>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              <ClipRevealImage
                wipe="left"
                delay={0.08}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] bg-[#0B2239]/5 shadow-2xs"
              >
                <Image
                  src="/images/views/upper-window-sea-view.jpg"
                  alt="Side view of Puri Beach and New Marine Drive from Shyam Beach Inn upper-floor window"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#0B2239]/90 px-2.5 py-0.5 text-[11px] font-medium text-white">
                  Upper-Floor Beach View
                </span>
              </ClipRevealImage>

              <ClipRevealImage
                wipe="right"
                delay={0.14}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] bg-[#0B2239]/5 shadow-2xs"
              >
                <Image
                  src="/images/attractions/puri-coastal-highway.jpg"
                  alt="Scenic palm-lined New Marine Drive coastal road in Puri, Odisha"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#0B2239]/90 px-2.5 py-0.5 text-[11px] font-medium text-white">
                  New Marine Drive Connectivity
                </span>
              </ClipRevealImage>
            </div>
          </SlideInRight>
        </div>

        {/* Centered CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <span>Explore Our Location</span>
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
