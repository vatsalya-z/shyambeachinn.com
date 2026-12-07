"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { FaCalendarCheck, FaStar, FaUmbrellaBeach, FaWhatsapp } from "react-icons/fa";
import {
  IoArrowForward,
  IoCall,
  IoChevronDown,
  IoLocationSharp,
  IoPause,
  IoPlay,
} from "react-icons/io5";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { HOME_HERO_SLIDES } from "@/data/heroSlides";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  EditorialHeadline,
  MagneticWrap,
} from "@/components/motion/MotionPrimitives";
import { WebGLGlassShatter } from "@/components/motion/WebGLGlassShatter";
import { QuickAvailabilityBar } from "@/components/sections/QuickAvailabilityBar";
import {
  ensureGsapRegistered,
  gsap,
  MOTION_MEDIA,
  prefersReducedMotion,
} from "@/lib/motion/gsapConfig";

export function HomeHero() {
  const { openBookingSheet } = useBooking();
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [requestedIndex, setRequestedIndex] = useState<{
    index: number;
    nonce: number;
  } | null>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBackdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = heroSectionRef.current;
    const backdrop = heroBackdropRef.current;
    if (
      !section ||
      !backdrop ||
      !ensureGsapRegistered() ||
      prefersReducedMotion()
    ) {
      return;
    }

    const mm = gsap.matchMedia();
    mm.add(MOTION_MEDIA.desktop, () => {
      gsap.fromTo(
        backdrop,
        { yPercent: 0, scale: 1 },
        {
          yPercent: 12,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const activeSlide = HOME_HERO_SLIDES[activeIndex] || HOME_HERO_SLIDES[0];

  function selectSlide(idx: number) {
    setRequestedIndex((prev) => ({ index: idx, nonce: (prev?.nonce ?? 0) + 1 }));
  }

  return (
    <section ref={heroSectionRef} className="relative overflow-hidden bg-[#071829]">
      {/* ================= DESKTOP FLAGSHIP FULL-BLEED GLASS SHATTER HERO (>= md) ================= */}
      <div className="hidden md:block relative min-h-[780px] lg:min-h-[840px]">
        <div ref={heroBackdropRef} className="absolute inset-0 will-change-transform">
          <WebGLGlassShatter
            slides={HOME_HERO_SLIDES}
            autoIntervalMs={5400}
            shatterDurationMs={1450}
            paused={paused}
            interactive
            requestedIndex={requestedIndex}
            onSlideChange={setActiveIndex}
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071829]/88 via-[#071829]/48 to-[#071829]/16" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071829]/95 via-transparent to-[#071829]/45" />
        </div>

        {/* Desktop Content Overlay (pointer-events-none wrapper lets clicks shatter glass anywhere) */}
        <div className="pointer-events-none relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-10 pb-12 flex flex-col justify-between min-h-[780px] lg:min-h-[840px]">
          {/* Top Bar: GMB Rating + Interactive Glass Shatter Controls */}
          <div className="flex items-center justify-between gap-4">
            <motion.a
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#071829]/74 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#071829]/90 transition"
            >
              <FaStar className="h-3.5 w-3.5 text-[#FBBC05]" />
              <span>
                {HOTEL.rating.value} ★ ({HOTEL.rating.count.toLocaleString("en-IN")} Google Reviews)
              </span>
              <span className="text-white/45">·</span>
              <span className="text-[#C9973E]">Golden Beach, Puri</span>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-auto flex items-center gap-2 rounded-full bg-[#071829]/74 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-[11px] font-medium text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E7B75F]" />
              <span className="text-white/90">Click photo to shatter</span>
              <span className="text-white/35">|</span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Hero slide selector">
                {HOME_HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.desktopSrc}
                    type="button"
                    onClick={() => selectSlide(idx)}
                    aria-label={`Show slide ${idx + 1}: ${s.caption}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "w-5 bg-[#E7B75F]"
                        : "w-2 bg-white/45 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume auto shatter" : "Pause auto shatter"}
                className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/12 hover:bg-white/25 transition cursor-pointer"
              >
                {paused ? (
                  <IoPlay className="h-3 w-3 text-[#E7B75F]" />
                ) : (
                  <IoPause className="h-3 w-3 text-white" />
                )}
              </button>
            </motion.div>
          </div>

          {/* Center 12-Col Editorial Grid */}
          <div className="grid grid-cols-12 gap-8 items-center my-auto py-8">
            <div className="col-span-7 space-y-5 text-white">
              <div className="h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeSlide.caption}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B75F]"
                  >
                    {activeIndex + 1} / {HOME_HERO_SLIDES.length} · {activeSlide.caption}
                  </motion.p>
                </AnimatePresence>
              </div>

              <h1 className="font-display text-5xl lg:text-[4rem] font-bold leading-[1.03] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
                <EditorialHeadline
                  immediate
                  delay={0.05}
                  segments={[
                    { text: "Wake Up Across From " },
                    { text: "Golden Beach", className: "text-[#E7B75F]" },
                    { text: " in Puri" },
                  ]}
                />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="text-base lg:text-lg text-white/90 leading-relaxed max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
              >
                Colonial coastal elegance meets newly renovated 4th &amp; 5th floor sea-view rooms — steps from the Bay of Bengal, 3 km from Shree Jagannath Temple, and home to{" "}
                <strong className="text-white font-semibold">
                  {HOTEL.restaurantName}
                </strong>
                .
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26 }}
                className="pointer-events-auto flex flex-wrap items-center gap-3 pt-1"
              >
                <MagneticWrap>
                  <button
                    type="button"
                    onClick={() => openBookingSheet()}
                    className="btn-shimmer inline-flex h-12 items-center gap-2 rounded-2xl bg-[#C9973E] px-6 text-sm font-bold text-[#0B2239] shadow-lg hover:bg-[#dca94d] hover:-translate-y-0.5 active:scale-[0.98] transition cursor-pointer"
                  >
                    <FaCalendarCheck className="h-4 w-4" />
                    Check Rooms &amp; Book Direct
                  </button>
                </MagneticWrap>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#128C7E] px-5 text-sm font-semibold text-white shadow-lg hover:bg-[#0f7a6d] hover:-translate-y-0.5 active:scale-[0.98] transition"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366] bg-white rounded-full p-[1px]" />
                  WhatsApp Reception
                </a>
                <a
                  href={HOTEL.phoneHref}
                  className="group/call inline-flex h-12 items-center gap-2 rounded-2xl bg-[#071829]/75 backdrop-blur-md border border-white/25 px-5 text-sm font-semibold text-white hover:bg-[#071829]/95 hover:border-[#38BDF8]/60 active:scale-[0.98] transition"
                >
                  <IoCall className="h-4 w-4 text-[#38BDF8] transition-transform duration-300 group-hover/call:-rotate-12" />
                  {HOTEL.phoneDisplay}
                </a>
              </motion.div>
            </div>

            {/* Right Floating Luxury Quick-Peek Card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="col-span-5 flex justify-end"
            >
              <div className="pointer-events-auto w-full max-w-sm rounded-3xl bg-[#071829]/78 backdrop-blur-xl border border-white/18 p-4 text-white shadow-[0_24px_60px_rgba(0,0,0,0.45)] space-y-3.5">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src="/images/hero/pro-seaview-room-desktop.jpg"
                    alt="Deluxe Sea View Room at Hotel Dreamland Puri"
                    fill
                    sizes="360px"
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-[#071829]/85 backdrop-blur-xs px-2.5 py-1 text-[10px] font-semibold text-[#E7B75F] border border-[#C9973E]/30">
                    4th &amp; 5th Floor Sea View
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/65">
                      Direct Tariff Starting
                    </p>
                    <p className="font-display text-2xl font-bold text-white">
                      ₹3,495 <span className="text-xs font-sans font-normal text-white/70">/ night</span>
                    </p>
                  </div>
                  <Link
                    href="/rooms"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/12 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white transition"
                  >
                    5 Room Types
                    <IoArrowForward className="h-3.5 w-3.5 text-[#C9973E]" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/12 text-center">
                  <div className="rounded-xl bg-white/6 py-2 px-1">
                    <p className="text-xs font-bold text-[#E7B75F]">0 m</p>
                    <p className="text-[10px] text-white/70">Golden Beach</p>
                  </div>
                  <div className="rounded-xl bg-white/6 py-2 px-1">
                    <p className="text-xs font-bold text-white">9:00 AM</p>
                    <p className="text-[10px] text-white/70">Check-in</p>
                  </div>
                  <div className="rounded-xl bg-white/6 py-2 px-1">
                    <p className="text-xs font-bold text-[#5EEAD4]">Bengali</p>
                    <p className="text-[10px] text-white/70">Bay View Dining</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Frosted Availability Dock + Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="pointer-events-auto space-y-3"
          >
            <QuickAvailabilityBar />
            <div className="hidden lg:flex items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/65">
              <span>Scroll to Explore</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex text-[#E7B75F]"
              >
                <IoChevronDown className="h-3.5 w-3.5" />
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ================= ANDROID MOBILE NATIVE GLASS-SHATTER HERO (< md) ================= */}
      <div className="md:hidden">
        <div className="relative h-[380px] sm:h-[420px] w-full">
          <WebGLGlassShatter
            slides={HOME_HERO_SLIDES}
            autoIntervalMs={5000}
            shatterDurationMs={1350}
            paused={paused}
            interactive
            requestedIndex={requestedIndex}
            onSlideChange={setActiveIndex}
            priority
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#071829]/55 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071829]/80 via-[#071829]/25 to-transparent" />

          {/* Top Pills */}
          <div className="pointer-events-none absolute top-3 inset-x-3 flex items-center justify-between gap-2">
            <a
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#071829]/78 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-semibold text-white"
            >
              <FaStar className="h-3 w-3 text-[#FBBC05]" />
              <span>3.9 ★ (1,285)</span>
            </a>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071829]/72 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-medium text-[#E7B75F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E7B75F]" />
              Tap photo to shatter
            </span>
          </div>

          {/* Mobile Slide Caption & Dots above Curved Sheet */}
          <div className="pointer-events-none absolute bottom-11 inset-x-3 flex items-center justify-between gap-2">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSlide.caption}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="rounded-full bg-[#071829]/72 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-semibold text-white truncate max-w-[65%]"
              >
                {activeSlide.caption}
              </motion.span>
            </AnimatePresence>

            <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-[#071829]/72 backdrop-blur-md border border-white/15 px-2.5 py-1.5">
              {HOME_HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.mobileSrc}
                  type="button"
                  onClick={() => selectSlide(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeIndex ? "w-4 bg-[#E7B75F]" : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Native Android Material 3 Curved Content Sheet */}
        <div className="relative z-10 -mt-8 rounded-t-[30px] bg-[#FAF8F4] px-4 pt-5 pb-6 shadow-[0_-10px_30px_rgba(7,24,41,0.28)]">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#526273]/25" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0F6D72] flex items-center justify-center text-center gap-1.5">
            <FaUmbrellaBeach className="h-3.5 w-3.5 text-[#0284C7] shrink-0" />
            Golden Beach · New Marine Drive Rd, Puri
          </p>

          <h1 className="mt-1.5 text-center font-display text-[32px] font-bold leading-[1.08] text-[#0B2239]">
            Wake Up Across From{" "}
            <span className="text-[#0F6D72]">Golden Beach</span> in Puri
          </h1>

          <p className="mt-2 text-center text-[13px] text-[#526273] leading-relaxed">
            Colonial coastal stay with 4th &amp; 5th floor sea-view rooms, authentic Bengali meals at{" "}
            <strong className="text-[#0B2239]">{HOTEL.restaurantName}</strong>, 3 km from Shree Jagannath Temple.
          </p>

          {/* Android 4-Tile Tonal Quick Action Dock */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => openBookingSheet()}
              className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#0B2239] py-3 px-1 text-white shadow-xs active:scale-95 transition"
            >
              <FaCalendarCheck className="h-4 w-4 text-[#C9973E]" />
              <span className="text-[11px] font-semibold">Book</span>
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#128C7E] py-3 px-1 text-white shadow-xs active:scale-95 transition"
            >
              <FaWhatsapp className="h-4 w-4 text-white" />
              <span className="text-[11px] font-semibold">WhatsApp</span>
            </a>

            <a
              href={HOTEL.phoneHref}
              className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-white border border-[#E7E1D6] py-3 px-1 text-[#0B2239] shadow-2xs active:scale-95 transition"
            >
              <IoCall className="h-4 w-4 text-[#0284C7]" />
              <span className="text-[11px] font-semibold">Call</span>
            </a>

            <a
              href={HOTEL.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-white border border-[#E7E1D6] py-3 px-1 text-[#0B2239] shadow-2xs active:scale-95 transition"
            >
              <IoLocationSharp className="h-4 w-4 text-[#EA4335]" />
              <span className="text-[11px] font-semibold">Map</span>
            </a>
          </div>

          <div className="mt-4">
            <QuickAvailabilityBar />
          </div>
        </div>
      </div>
    </section>
  );
}
