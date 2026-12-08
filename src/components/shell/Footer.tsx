import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import {
  IoCall,
  IoLocationSharp,
  IoOpenOutline,
  IoTime,
} from "react-icons/io5";
import { HOTEL, ROOMS } from "@/data/hotel";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Shyam Beach Inn" },
  { href: "/rooms", label: "Our Rooms & Suites" },
  { href: "/gallery", label: "Hotel Photo Gallery" },
  { href: "/contact", label: "Contact Us & Directions" },
];

export function Footer() {
  return (
    <footer className="bg-[#0B2239] text-white border-t border-white/12 pb-24 md:pb-10 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-10">
          {/* Column 1: Official Logo, Brand Description & Verified GMB Link (4 cols) */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white/10 border border-white/15 p-1.5">
                <Image
                  src="/images/brand/shyam-logo.png"
                  alt="Shyam Beach Inn Puri official logo"
                  width={48}
                  height={48}
                  className="h-10 w-10 object-contain brightness-0 invert"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold leading-none text-white group-hover:text-[#C9973E] transition">
                  {HOTEL.name}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#C9973E]">
                  Puri, Odisha · Near Golden Beach
                </p>
              </div>
            </Link>

            <p className="text-sm text-white/80 leading-relaxed">
              A newly constructed coastal hotel in Puri, Odisha located on New
              Marine Drive Road near Sagar Vihar — offering spotless AC rooms,
              family suites, side sea-view dining, and dedicated front parking
              just 100 metres from Golden Beach.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={HOTEL.gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/18 transition"
              >
                <FaStar className="h-3.5 w-3.5 text-[#FBBC05]" aria-hidden="true" />
                <span>
                  {HOTEL.rating.value}★ ({HOTEL.rating.count} Google Reviews)
                </span>
                <IoOpenOutline className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation Links (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9973E] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#C9973E] transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Room Categories & Hotel Pages (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9973E] mb-4">
              Rooms &amp; Guest Info
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {ROOMS.map((room) => (
                <li key={room.slug}>
                  <Link
                    href={`/rooms#${room.slug}`}
                    className="hover:text-[#C9973E] transition"
                  >
                    {room.shortName} Room
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#contact-location"
                  className="hover:text-[#C9973E] transition"
                >
                  Location &amp; Google Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Address & Contact Info (3 cols) */}
          <div className="col-span-2 lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9973E]">
              Contact &amp; Location
            </h3>

            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <IoLocationSharp
                  className="h-4 w-4 text-[#C9973E] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  Shyam Beach Inn, C1, New Marine Drive Road, Near Sagar Vihar,
                  Baliapanda Housing Board Colony, Puri, Odisha – 752001
                </address>
              </div>

              <div className="flex items-center gap-2.5">
                <IoCall
                  className="h-4 w-4 text-[#C9973E] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={HOTEL.phoneHref}
                  className="hover:text-[#C9973E] transition"
                >
                  {HOTEL.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <IoTime
                  className="h-4 w-4 text-[#C9973E] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Check-in: {HOTEL.checkInTime} · Check-out: {HOTEL.checkOutTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Verified Business Links */}
        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>
            © 2026 {HOTEL.name}, Puri, Odisha. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>Plus Code: {HOTEL.address.plusCode}</span>
            <a
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition"
            >
              Google Business Profile
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
