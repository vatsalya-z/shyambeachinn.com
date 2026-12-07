import React from "react";
import Link from "next/link";
import { FaStar, FaWhatsapp } from "react-icons/fa";
import {
  IoCall,
  IoLocationSharp,
  IoOpenOutline,
  IoTime,
} from "react-icons/io5";
import { BrandCrest } from "@/components/icons/BrandIcons";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";

export function Footer() {
  return (
    <footer className="bg-[#0B2239] text-white border-t border-white/10 pb-28 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Rating */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#C9973E]">
                <BrandCrest className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-2xl font-bold leading-none">
                  {HOTEL.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-white/70 mt-1">
                  shyambeachinn.com
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Colonial-inspired seafront stay directly across New Marine Drive Rd from Golden Beach, Puri — 3 km from Shree Jagannath Temple.
            </p>
            <a
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition"
            >
              <FaStar className="h-3.5 w-3.5 text-[#FBBC05]" />
              <span>
                {HOTEL.rating.value}/5 ({HOTEL.rating.count.toLocaleString("en-IN")} Google Reviews)
              </span>
              <IoOpenOutline className="h-3.5 w-3.5 opacity-75" />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#C9973E] mb-4">
              Explore Hotel
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About &amp; Amenities
                </Link>
              </li>
              <li>
                <Link href="/rooms" className="hover:text-white transition">
                  Rooms &amp; Sea-View Suites
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition">
                  Photo Gallery (32 Photos)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Official NAP & Timings */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#C9973E] mb-4">
              Address &amp; Timings
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <IoLocationSharp className="h-4 w-4 text-[#FF6B5B] shrink-0 mt-0.5" />
                <div>
                  <p>{HOTEL.address.full}</p>
                  <p className="text-xs text-white/60 mt-1">
                    Plus Code: {HOTEL.address.plusCode}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <IoTime className="h-4 w-4 text-[#FBBF24] shrink-0 mt-0.5" />
                <div>
                  <p>Check-in: {HOTEL.checkInTime}</p>
                  <p>Check-out: {HOTEL.checkOutTime}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Booking & Contact CTAs */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#C9973E] mb-4">
              Direct Reservations
            </h3>
            <div className="space-y-2.5">
              <a
                href={HOTEL.phoneHref}
                className="flex items-center gap-2.5 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition"
              >
                <IoCall className="h-4 w-4 text-[#38BDF8]" />
                Call {HOTEL.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-xl bg-[#128C7E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0f7a6d] transition"
              >
                <FaWhatsapp className="h-4 w-4 text-white" />
                WhatsApp Reception
              </a>
              <p className="text-xs text-white/65 pt-1">
                Landlines: {HOTEL.landlines.join(" / ")}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            © 2026 {HOTEL.name} ({HOTEL.domain.replace("https://", "")}). All rights reserved.
          </p>
          <p>
            Ballia Panda, New Marine Drive Rd, Puri, Odisha 752001 ·{" "}
            <a
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              Google Business Profile
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
