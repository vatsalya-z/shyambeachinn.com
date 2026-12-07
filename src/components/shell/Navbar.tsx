"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, CalendarCheck2, MapPin, Phone, Waves } from "lucide-react";
import { HOTEL } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/rooms", label: "Rooms" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const MOBILE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Dreamland Puri", subtitle: "Golden Beach, Puri" },
  "/about": { title: "About & Amenities", subtitle: "Heritage Seafront Stay" },
  "/rooms": { title: "Rooms & Suites", subtitle: "Sea-View & Family Stays" },
  "/gallery": { title: "Photo Gallery", subtitle: "32 Verified GMB Photos" },
  "/contact": { title: "Contact & Map", subtitle: "24/7 Desk · 083192 27897" },
};

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { openBookingSheet } = useBooking();

  const isHome = pathname === "/";
  const mobileMeta = MOBILE_TITLES[pathname] || MOBILE_TITLES["/"];

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E1D6]/90 bg-[#FAF8F4]/92 backdrop-blur-md">
      {/* Android Material 3 Top App Bar (Mobile < md) */}
      <div className="flex md:hidden h-14 items-center justify-between px-3 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {isHome ? (
            <Link
              href="/"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B2239] text-[#C9973E] shadow-xs"
              aria-label="Hotel Dreamland Puri Home"
            >
              <Waves className="h-5 w-5" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#0B2239] active:bg-[#0B2239]/10 transition"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <div className="min-w-0">
            <p className="truncate font-display text-[19px] font-bold leading-tight text-[#0B2239]">
              {mobileMeta.title}
            </p>
            <p className="truncate text-[11px] font-medium text-[#526273]">
              {mobileMeta.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href={HOTEL.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Google Maps Directions"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E7E1D6] text-[#0F6D72] active:scale-95 transition"
          >
            <MapPin className="h-4 w-4" />
          </a>
          <a
            href={HOTEL.phoneHref}
            aria-label="Call Hotel Dreamland Puri"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E7E1D6] text-[#0B2239] active:scale-95 transition"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => openBookingSheet()}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0B2239] px-3 text-xs font-semibold text-white active:scale-95 transition"
          >
            <CalendarCheck2 className="h-3.5 w-3.5 text-[#C9973E]" />
            Book
          </button>
        </div>
      </div>

      {/* Desktop Luxury Header (>= md) */}
      <div className="hidden md:flex mx-auto max-w-7xl h-18 items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2239] text-[#C9973E] shadow-xs group-hover:bg-[#0F6D72] group-hover:text-white transition">
            <Waves className="h-5 w-5" />
          </div>
          <div>
            <span className="block font-display text-2xl font-bold leading-none text-[#0B2239]">
              Hotel Dreamland Puri
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#526273] mt-0.5">
              Golden Beach · New Marine Drive
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#12202E] hover:text-[#0F6D72]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="desktop-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0B2239] -z-10 shadow-xs"
                  />
                ) : null}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={HOTEL.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E1D6] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B2239] hover:border-[#0F6D72] transition"
          >
            <Phone className="h-3.5 w-3.5 text-[#0F6D72]" />
            {HOTEL.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => openBookingSheet()}
            className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#0F6D72] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#0B2239] active:scale-[0.98] transition cursor-pointer"
          >
            <CalendarCheck2 className="h-4 w-4 text-[#C9973E]" />
            Book Direct
          </button>
        </div>
      </div>
    </header>
  );
}
