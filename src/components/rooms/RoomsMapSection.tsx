"use client";

import React from "react";
import { IoNavigate, IoOpenOutline } from "react-icons/io5";
import { HOTEL } from "@/data/hotel";
import { ClipRevealImage, Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function RoomsMapSection() {
  return (
    <section
      aria-labelledby="rooms-map-heading"
      className="bg-white border-t border-[#E7E1D6] py-12 md:py-16 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="rooms-map-heading"
          eyebrow="Verified Google Maps Location"
          heading="Find Shyam Beach Inn in Puri"
          subtitle="C1, New Marine Drive Road, Near Sagar Vihar, Baliapanda Housing Board Colony, Puri, Odisha – 752001 — just 100 metres from Golden Beach."
        />

        <ClipRevealImage
          wipe="bottom"
          className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E7E1D6] bg-[#FAF8F4] shadow-xs"
        >
          <div className="relative w-full h-[300px] sm:h-[380px] md:h-[420px] overflow-hidden">
            <iframe
              title="Shyam Beach Inn Google Maps Location (19.7880892, 85.8012439)"
              src="https://maps.google.com/maps?q=19.7880892,85.8012439&z=16&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full max-w-full border-0"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E7E1D6] bg-white px-4 py-3.5 sm:px-6 sm:py-4">
            <div className="text-center sm:text-left">
              <p className="text-xs sm:text-sm font-bold text-[#0B2239]">
                Shyam Beach Inn · Plus Code: {HOTEL.address.plusCode}
              </p>
              <p className="text-[11px] sm:text-xs text-[#526273]">
                Coordinates: {HOTEL.geo.lat}, {HOTEL.geo.lng} · Dedicated front car &amp; bike parking
              </p>
            </div>

            <div className="flex items-center justify-center gap-2.5 shrink-0">
              <a
                href={HOTEL.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0B2239] px-4 text-xs font-semibold text-white hover:bg-[#0F6D72] transition"
              >
                <IoNavigate className="h-3.5 w-3.5 text-[#C9973E]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={HOTEL.gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#FAF8F4] border border-[#E7E1D6] px-4 text-xs font-semibold text-[#0B2239] hover:border-[#0F6D72] hover:text-[#0F6D72] transition"
              >
                <span>Open in Maps</span>
                <IoOpenOutline className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </ClipRevealImage>

        <Reveal className="mt-8 flex justify-center">
          <a
            href={HOTEL.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] transition"
          >
            <IoNavigate className="h-4 w-4 text-[#C9973E]" aria-hidden="true" />
            <span>Open Full Directions in Google Maps</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
