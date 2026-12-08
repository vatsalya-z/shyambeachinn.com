"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { FaCalendarCheck } from "react-icons/fa";
import { IoArrowBack, IoCall } from "react-icons/io5";
import { BrandCrest } from "@/components/icons/BrandIcons";
import { HOTEL } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import { MobileDrawer } from "@/components/shell/MobileDrawer";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/rooms", label: "Rooms" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const MOBILE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Shyam Beach Inn", subtitle: "Baliapanda · Golden Beach" },
  "/about": { title: "About & Amenities", subtitle: "4.9★ Newly Built Stay" },
  "/rooms": { title: "Rooms & Suites", subtitle: "Deluxe, Balcony & Family" },
  "/gallery": { title: "Photo Gallery", subtitle: "18 Verified GMB Photos" },
  "/contact": { title: "Contact & Map", subtitle: "Front Desk · +91 96800 62522" },
};

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { openBookingSheet } = useBooking();
  const [drawerOpen, setDrawerOpen] = useState(false);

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
    <>
      <header className="sticky top-0 z-40 border-b border-[#E7E1D6]/90 bg-[#FAF8F4]/95 backdrop-blur-md">
        {/* Mobile & Tablet Top App Bar (< lg) */}
        <div className="flex lg:hidden h-14 items-center justify-between px-3.5 sm:px-5 gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {isHome ? (
              <Link
                href="/"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B2239] text-[#C9973E] shadow-xs"
                aria-label="Shyam Beach Inn Home"
              >
                <BrandCrest className="h-5 w-5" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleBack}
                aria-label="Go back"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E7E1D6] text-[#0B2239] shadow-2xs active:scale-95 transition"
              >
                <IoArrowBack className="h-4.5 w-4.5" />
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

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="group flex h-10 w-10 shrink-0 flex-col items-end justify-center gap-[4.5px] rounded-xl bg-[#0F6D72] px-2.5 border border-[#0F6D72] shadow-xs hover:bg-[#0B2239] hover:border-[#C9973E]/40 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="block h-[2px] w-5 rounded-full bg-white transition-all duration-200 group-hover:w-5"
            />
            <span
              aria-hidden="true"
              className="block h-[2px] w-3.5 rounded-full bg-[#C9973E] transition-all duration-200 group-hover:w-5 group-hover:bg-white"
            />
            <span
              aria-hidden="true"
              className="block h-[2px] w-4 rounded-full bg-white transition-all duration-200 group-hover:w-5"
            />
          </button>
        </div>

        {/* Desktop Main Navigation Bar (>= lg) */}
        <div className="hidden lg:flex mx-auto max-w-7xl h-18 items-center justify-between px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2239] text-[#C9973E] shadow-xs group-hover:bg-[#0F6D72] group-hover:text-white transition">
              <BrandCrest className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-display text-2xl font-bold leading-none text-[#0B2239]">
                Shyam Beach Inn
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#526273] mt-0.5">
                New Marine Drive · Baliapanda, Puri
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
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors after:content-[''] after:absolute after:bottom-1 after:left-4 after:right-4 after:h-[2px] after:rounded-full after:bg-[#C9973E] after:origin-left after:transition-transform after:duration-300 ${
                    active
                      ? "text-white after:scale-x-0"
                      : "text-[#12202E] hover:text-[#0F6D72] after:scale-x-0 hover:after:scale-x-100"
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

          <div className="grid grid-cols-2 items-center gap-2.5">
            <a
              href={HOTEL.phoneHref}
              aria-label={`Call ${HOTEL.phoneDisplay}`}
              className="group/call inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#0B2239] px-4 text-sm font-semibold whitespace-nowrap text-white shadow-xs hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition"
            >
              <IoCall className="h-4 w-4 text-[#C9973E] transition-transform duration-300 group-hover/call:-rotate-12 shrink-0" aria-hidden="true" />
              <span>Call</span>
            </a>
            <button
              type="button"
              onClick={() => openBookingSheet()}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#0F6D72] px-4 text-sm font-semibold whitespace-nowrap text-white shadow-xs hover:bg-[#0B2239] hover:-translate-y-0.5 active:scale-[0.98] transition cursor-pointer"
            >
              <FaCalendarCheck className="h-4 w-4 text-[#C9973E] shrink-0" />
              <span>Book Direct</span>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
