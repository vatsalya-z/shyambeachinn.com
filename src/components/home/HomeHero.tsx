"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { FaCalendarCheck, FaWhatsapp } from "react-icons/fa";
import { IoCall, IoChevronDown, IoLocationSharp } from "react-icons/io5";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import { MagneticWrap } from "@/components/motion/MotionPrimitives";
import { QuickAvailabilityBar } from "@/components/sections/QuickAvailabilityBar";
import {
  ensureGsapRegistered,
  gsap,
  MOTION_MEDIA,
  prefersReducedMotion,
} from "@/lib/motion/gsapConfig";

const HOME_HERO_IMAGE = "/images/hero/home-hero-beachside.jpg";
const HOME_HERO_ALT =
  "Shyam Beach Inn coastal twilight facade beside Puri Beach, Odisha";

export function HomeHero() {
  const { openBookingSheet } = useBooking();
  const shouldReduceMotion = useReducedMotion();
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
          yPercent: 10,
          scale: 1.04,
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

  const fadeInitial = shouldReduceMotion ? false : { opacity: 0, y: 14 };
  const fadeAnimate = { opacity: 1, y: 0 };

  return (
    <section
      ref={heroSectionRef}
      aria-label="Shyam Beach Inn Hero"
      className="relative overflow-hidden bg-[#06162B]"
    >
      {/* ================= UNIFIED RESPONSIVE HERO (Stacked Image+Navy Panel on Mobile, Full-Bleed on Desktop) ================= */}
      <div className="relative md:min-h-[580px] lg:min-h-[calc(100svh-73px)] md:flex md:flex-col md:justify-between">
        {/* Top Clean HD Hero Image on Mobile (aspect-[16/10]) -> Full-Bleed Background on Desktop/Tablet */}
        <div
          ref={heroBackdropRef}
          className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-auto md:absolute md:inset-0 will-change-transform"
        >
          <Image
            src={HOME_HERO_IMAGE}
            alt={HOME_HERO_ALT}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-[64%_center] md:object-center"
          />

          {/* Mobile: Seamless bottom fade into the #06162B navy panel below (zero text over image) */}
          <div
            aria-hidden="true"
            className="pointer-events-none md:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06162B] via-[#06162B]/45 to-transparent"
          />

          {/* Desktop & Tablet: Subtle Left-Side Dark Blue Readability Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-[56%] lg:w-[50%] bg-gradient-to-r from-[#05152b]/80 via-[#071d3a]/45 to-transparent"
          />
        </div>

        {/* Text Panel: Clean #06162B Panel Below Image on Mobile -> Left Overlay on Tablet/Desktop */}
        <div className="relative z-10 bg-[#06162B] md:bg-transparent flex flex-col justify-start md:justify-between md:min-h-[580px] lg:min-h-[calc(100svh-73px)] px-5 sm:px-8 pt-2 pb-8 md:pt-8 md:pb-12 lg:pb-24 xl:pb-28 md:pl-[6%] lg:pl-[6.5%] xl:pl-[7%] md:pr-6">
          <div className="md:my-auto w-full md:max-w-[42%] lg:max-w-[41%] xl:max-w-[520px]">
            {/* Brand Eyebrow */}
            <motion.p
              initial={fadeInitial}
              animate={fadeAnimate}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] lg:text-xs font-semibold uppercase tracking-[0.24em] text-[#D9AD62] mb-2.5 md:mb-3.5"
            >
              SHYAM BEACH INN
              <span className="md:hidden text-white/45 mx-2">/</span>
              <span className="md:hidden text-[#F8F5EF]">PURI, ODISHA</span>
            </motion.p>

            {/* Single Semantic Main Heading */}
            <motion.h1
              initial={fadeInitial}
              animate={fadeAnimate}
              transition={{
                duration: 0.7,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display font-medium text-[#F8F5EF] text-[34px] sm:text-[40px] md:text-[46px] lg:text-[58px] xl:text-[66px] leading-[1.12] tracking-[-0.01em] drop-shadow-[0_4px_24px_rgba(3,12,26,0.45)]"
            >
              <span className="block">A Comfortable Stay</span>
              <span className="block">
                by the{" "}
                <span className="italic font-medium text-[#D9AD62]">
                  Puri Beach
                </span>
              </span>
            </motion.h1>

            {/* Subtle Golden Decorative Divider */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "left center" }}
              className="my-3.5 md:my-5 flex items-center gap-2.5"
            >
              <span className="h-[1.5px] w-14 md:w-16 lg:w-20 bg-gradient-to-r from-[#D9AD62] to-[#D9AD62]/30" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#D9AD62]" />
            </motion.div>

            {/* Exact Description */}
            <motion.p
              initial={fadeInitial}
              animate={fadeAnimate}
              transition={{
                duration: 0.7,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[14px] sm:text-[15px] md:text-[16px] lg:text-[18px] text-[#EAE8E2] font-normal leading-relaxed max-w-[460px] drop-shadow-[0_2px_12px_rgba(3,12,26,0.4)]"
            >
              Experience warm hospitality, modern comfort and{" "}
              <br className="hidden lg:inline" />
              the serene charm of Puri, Odisha.
            </motion.p>

            {/* Preserved Direct Booking & Contact CTAs (Tablet & Desktop) */}
            <motion.div
              initial={fadeInitial}
              animate={fadeAnimate}
              transition={{
                duration: 0.65,
                delay: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="hidden md:flex mt-7 flex-wrap items-center gap-3"
            >
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => openBookingSheet()}
                  className="btn-shimmer inline-flex h-11 xl:h-12 items-center gap-2 rounded-2xl bg-[#D9AD62] px-5 xl:px-6 text-sm font-semibold text-[#071829] shadow-lg hover:bg-[#e3ba72] hover:-translate-y-0.5 active:scale-[0.98] transition cursor-pointer"
                >
                  <FaCalendarCheck className="h-4 w-4" />
                  Book Direct
                </button>
              </MagneticWrap>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 xl:h-12 items-center gap-2 rounded-2xl bg-[#128C7E] px-4 xl:px-5 text-sm font-semibold text-white shadow-lg hover:bg-[#0f7a6d] hover:-translate-y-0.5 active:scale-[0.98] transition"
              >
                <FaWhatsapp className="h-4 w-4 text-[#25D366] bg-white rounded-full p-[1px]" />
                WhatsApp
              </a>
              <a
                href={HOTEL.phoneHref}
                className="group/call inline-flex h-11 xl:h-12 items-center gap-2 rounded-2xl bg-[#071829]/72 backdrop-blur-md border border-white/22 px-4 xl:px-5 text-sm font-semibold text-[#F8F5EF] hover:bg-[#071829]/90 hover:border-[#D9AD62]/55 active:scale-[0.98] transition"
              >
                <IoCall className="h-4 w-4 text-[#38BDF8] transition-transform duration-300 group-hover/call:-rotate-12" />
                {HOTEL.phoneDisplay}
              </a>
            </motion.div>
          </div>

          {/* Subtle Scroll Indicator (Desktop) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="hidden lg:flex items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#EAE8E2]/70"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex text-[#D9AD62]"
            >
              <IoChevronDown className="h-3.5 w-3.5" />
            </motion.span>
          </motion.div>
        </div>
      </div>

      {/* ================= MOBILE QUICK ACTION DOCK & AVAILABILITY BAR (< md) ================= */}
      <div className="md:hidden relative z-10 bg-[#FAF8F4] px-4 sm:px-6 pt-5 pb-6 border-t border-[#E7E1D6]">
        {/* Android 4-Tile Tonal Quick Action Dock */}
        <div className="grid grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => openBookingSheet()}
            className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#0B2239] py-3 px-1 text-white shadow-xs active:scale-95 transition"
          >
            <FaCalendarCheck className="h-4 w-4 text-[#D9AD62]" />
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
    </section>
  );
}
