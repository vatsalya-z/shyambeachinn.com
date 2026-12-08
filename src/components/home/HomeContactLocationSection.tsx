"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import {
  IoArrowForward,
  IoCall,
  IoLocationSharp,
  IoNavigate,
  IoOpenOutline,
} from "react-icons/io5";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { ClipRevealImage, Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function HomeContactLocationSection() {
  return (
    <section
      id="contact-location"
      aria-labelledby="contact-location-heading"
      className="bg-white border-t border-[#E7E1D6] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-location-heading"
          eyebrow="24/7 Front Desk & Verified Coordinates"
          heading="Contact Us & Location"
          subtitle="Reach Shyam Beach Inn directly for room availability and tariffs, or navigate straight to our front gate on New Marine Drive Road near Sagar Vihar."
        />

        {/* Equal Two-Column Layout: 2x2 Mobile-Native Contact Grid Left + Google Map Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 items-stretch">
          {/* LEFT COLUMN: Mobile-Native 2x2 Contact Cards Grid */}
          <Reveal
            direction="left"
            className="grid grid-cols-2 gap-2.5 sm:gap-4 content-stretch"
          >
            {/* 1. Hotel Address */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-3.5 sm:p-5 shadow-2xs hover:border-[#0F6D72]/50 transition min-w-0">
              <div>
                <span className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#0B2239] text-[#C9973E]">
                  <IoLocationSharp className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-display text-base sm:text-xl font-bold text-[#0B2239]">
                  Hotel Address
                </h3>
                <address className="mt-1.5 not-italic text-[11px] sm:text-sm text-[#526273] leading-relaxed">
                  <strong className="font-semibold text-[#12202E]">
                    Shyam Beach Inn,
                  </strong>
                  <br />
                  C1, New Marine Drive Road, Near Sagar Vihar, Baliapanda Housing Board Colony, Puri, Odisha – 752001.
                </address>
              </div>
            </div>

            {/* 2. Contact Number */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-3.5 sm:p-5 shadow-2xs hover:border-[#0F6D72]/50 transition min-w-0">
              <div>
                <span className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#0B2239] text-[#C9973E]">
                  <IoCall className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-display text-base sm:text-xl font-bold text-[#0B2239]">
                  Contact Number
                </h3>
                <p className="mt-1 text-[11px] sm:text-xs text-[#526273] leading-relaxed">
                  24/7 Front Office &amp; Direct Room Reservations
                </p>
              </div>

              <a
                href={HOTEL.phoneHref}
                className="mt-3 inline-flex items-center gap-1 text-xs sm:text-base font-bold text-[#0F6D72] hover:text-[#0B2239] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition break-words"
              >
                {HOTEL.phoneDisplay}
              </a>
            </div>

            {/* 3. Direct WhatsApp & Online Enquiry */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-3.5 sm:p-5 shadow-2xs hover:border-[#0F6D72]/50 transition min-w-0">
              <div>
                <span className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#25D366] text-white">
                  <FaWhatsapp className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-display text-base sm:text-xl font-bold text-[#0B2239]">
                  WhatsApp Desk
                </h3>
                <p className="mt-1 text-[11px] sm:text-xs text-[#526273] leading-relaxed">
                  Instant room enquiry on WhatsApp or online booking form.
                </p>
              </div>

              <div className="mt-3 flex flex-col gap-1 text-xs sm:text-sm font-semibold">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F6D72] hover:text-[#0B2239] hover:underline"
                >
                  Chat on WhatsApp →
                </a>
                <Link
                  href="/contact"
                  className="text-[11px] sm:text-xs text-[#0B2239] hover:text-[#0F6D72] hover:underline"
                >
                  Online Inquiry Form
                </Link>
              </div>
            </div>

            {/* 4. Location & Directions */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-3.5 sm:p-5 shadow-2xs hover:border-[#0F6D72]/50 transition min-w-0">
              <div>
                <span className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#0B2239] text-[#C9973E]">
                  <IoNavigate className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-display text-base sm:text-xl font-bold text-[#0B2239]">
                  Directions
                </h3>
                <p className="mt-1 text-[11px] sm:text-xs text-[#526273] leading-relaxed">
                  Plus Code: <strong className="text-[#12202E]">QRQ2+6F</strong> · Front car &amp; bike parking.
                </p>
              </div>

              <div className="mt-3">
                <a
                  href={HOTEL.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0B2239] px-3 sm:px-4 text-[11px] sm:text-xs font-semibold text-white hover:bg-[#0F6D72] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
                >
                  <IoNavigate className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#C9973E] shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* RIGHT COLUMN: Responsive Google Maps Embed (19.7880892, 85.8012439) */}
          <ClipRevealImage
            wipe="bottom"
            className="flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-[#FAF8F4] border border-[#E7E1D6] shadow-xs min-w-0 max-w-full"
          >
            <div className="relative w-full flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-full overflow-hidden">
              <iframe
                title="Shyam Beach Inn Google Maps Location (19.7880892, 85.8012439)"
                src="https://maps.google.com/maps?q=19.7880892,85.8012439&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full max-w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E7E1D6] bg-white px-4 py-3 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0B2239]">
                  Shyam Beach Inn · Baliapanda, Puri
                </p>
                <p className="text-[10px] sm:text-[11px] text-[#526273]">
                  Lat {HOTEL.geo.lat}, Lng {HOTEL.geo.lng} · 100 m from Golden Beach
                </p>
              </div>
              <a
                href={HOTEL.gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl bg-[#FAF8F4] border border-[#E7E1D6] px-3 sm:px-4 text-[11px] sm:text-xs font-semibold text-[#0B2239] hover:border-[#0F6D72] hover:text-[#0F6D72] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition shrink-0 touch-manipulation"
              >
                <span>Open in Google Maps</span>
                <IoOpenOutline className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </ClipRevealImage>
        </div>

        {/* Centered Section CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <span>Visit Contact &amp; Booking Inquiry Page</span>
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
