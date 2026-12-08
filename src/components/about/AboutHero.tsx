"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { CoastalWaveDivider } from "@/components/motion/MotionPrimitives";

const ABOUT_HERO_IMAGE = "/images/about/shyam_beach_inn_about_hero.jpg";
const ABOUT_HERO_ALT =
  "Warm marble reception lobby and lounge at Shyam Beach Inn Puri";

export function AboutHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="About Shyam Beach Inn"
      className="relative overflow-hidden bg-[#06162B] text-white md:min-h-[580px] lg:min-h-[calc(100svh-73px)] lg:max-h-[780px] md:flex md:flex-col md:justify-between"
    >
      {/* Top Clean HD Hero Image on Mobile (aspect-[16/10]) -> Full-Bleed Background on Desktop/Tablet */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-auto md:absolute md:inset-0">
        <Image
          src={ABOUT_HERO_IMAGE}
          alt={ABOUT_HERO_ALT}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[58%_center] md:object-center"
        />

        {/* Mobile: Seamless bottom fade into the #06162B navy panel below */}
        <div
          aria-hidden="true"
          className="pointer-events-none md:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06162B] via-[#06162B]/45 to-transparent"
        />

        {/* Desktop & Tablet: Subtle Dark Navy Gradient on the Left */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-[62%] lg:w-[54%] bg-gradient-to-r from-[#06162B]/86 via-[#071B34]/54 to-transparent"
        />
      </div>

      {/* Text Panel: Clean #06162B Panel Below Photo on Mobile -> Left-Aligned Overlay on Desktop */}
      <div className="relative z-10 bg-[#06162B] md:bg-transparent px-5 sm:px-8 pt-2 pb-8 md:flex-1 md:flex md:items-center md:pl-[7%] xl:pl-[7.5%] md:pr-8 md:py-16 lg:pb-24">
        <div className="w-full max-w-[440px] flex flex-col items-start text-left">
          {/* Mobile Breadcrumb (matching reference layout) */}
          <nav
            aria-label="Breadcrumb"
            className="md:hidden flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] mb-2.5"
          >
            <Link href="/" className="text-[#D9AD62] hover:underline">
              Home
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-[#F8F5EF]">About</span>
          </nav>

          {/* 1. Official Shyam Beach Inn Logo (Desktop & Tablet) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block mb-6"
          >
            <Image
              src="/images/brand/shyam-logo.png"
              alt="SHYAM BEACH INN"
              width={124}
              height={124}
              priority
              className="h-[112px] w-[112px] lg:h-[124px] lg:w-[124px] object-contain brightness-0 invert opacity-95 drop-shadow-[0_4px_16px_rgba(6,22,43,0.45)]"
            />
          </motion.div>

          {/* 2. Main Heading: About Us */}
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-display font-normal text-[#F8F5EF] text-[36px] sm:text-[42px] md:text-[52px] lg:text-[62px] xl:text-[66px] leading-[1.08] tracking-[-0.01em] drop-shadow-[0_4px_20px_rgba(6,22,43,0.45)]"
          >
            About Us
          </motion.h1>

          {/* 3. Champagne-Gold Decorative Divider (55px x 2px) */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { width: 0, opacity: 0 }}
            animate={{ width: 55, opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-[2px] bg-[#D6AD62] my-4 md:my-5"
          />

          {/* 4. Exact Description Paragraph */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-sans font-normal text-[14px] sm:text-[15px] lg:text-[18px] leading-[1.68] text-[#F0EAE0] max-w-[390px] drop-shadow-[0_2px_12px_rgba(6,22,43,0.4)]"
          >
            Modern Comfort, Warm Hospitality &amp; a Prime Location in Puri.
          </motion.p>
        </div>
      </div>

      {/* Desktop Seamless Bottom Wave Transition */}
      <div className="hidden md:block relative z-10">
        <CoastalWaveDivider fill="#FAF8F4" />
      </div>
    </section>
  );
}
