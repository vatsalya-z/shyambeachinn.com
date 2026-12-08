"use client";

import React from "react";
import Image from "next/image";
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
      className="relative overflow-hidden bg-[#06162B] text-white min-h-[460px] sm:min-h-[500px] md:min-h-[580px] lg:min-h-[calc(100svh-73px)] lg:max-h-[780px] flex flex-col justify-between"
    >
      {/* Existing About Hero Background Image */}
      <div className="absolute inset-0">
        <Image
          src={ABOUT_HERO_IMAGE}
          alt={ABOUT_HERO_ALT}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-center"
        />

        {/* Subtle Dark Navy Gradient on the Left for Readability (Desktop & Tablet) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-[62%] lg:w-[54%] bg-gradient-to-r from-[#06162B]/86 via-[#071B34]/54 to-transparent"
        />

        {/* Subtle Dark Navy Readability Gradient (Mobile) */}
        <div
          aria-hidden="true"
          className="pointer-events-none md:hidden absolute inset-0 bg-gradient-to-r from-[#06162B]/86 via-[#071B34]/66 to-[#06162B]/35"
        />
      </div>

      {/* Left-Side Vertically Centered Editorial Content */}
      <div className="relative z-10 flex-1 flex items-center px-6 sm:px-8 md:pl-[7%] xl:pl-[7.5%] md:pr-8 py-14 md:py-16 lg:pb-24">
        <div className="w-full max-w-[440px] flex flex-col items-start text-left">
          {/* 1. Official Shyam Beach Inn Logo */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 md:mb-6"
          >
            <Image
              src="/images/brand/shyam-logo.png"
              alt="SHYAM BEACH INN"
              width={124}
              height={124}
              priority
              className="h-[88px] w-[88px] sm:h-[98px] sm:w-[98px] md:h-[112px] md:w-[112px] lg:h-[124px] lg:w-[124px] object-contain brightness-0 invert opacity-95 drop-shadow-[0_4px_16px_rgba(6,22,43,0.45)]"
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
            className="font-display font-normal text-[#F8F5EF] text-[38px] sm:text-[44px] md:text-[52px] lg:text-[62px] xl:text-[66px] leading-[1.08] tracking-[-0.01em] drop-shadow-[0_4px_20px_rgba(6,22,43,0.45)]"
          >
            About Us
          </motion.h1>

          {/* 3. Small Horizontal Champagne-Gold Decorative Divider (55px x 2px, 20px above & below) */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { width: 0, opacity: 0 }}
            animate={{ width: 55, opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-[2px] bg-[#D6AD62] my-5"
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
            className="font-sans font-normal text-[15px] sm:text-[16px] lg:text-[18px] leading-[1.7] text-[#F0EAE0] max-w-[390px] drop-shadow-[0_2px_12px_rgba(6,22,43,0.4)]"
          >
            Modern Comfort, Warm Hospitality &amp; a Prime Location in Puri.
          </motion.p>
        </div>
      </div>

      {/* Seamless Bottom Wave Transition */}
      <div className="relative z-10">
        <CoastalWaveDivider fill="#FAF8F4" />
      </div>
    </section>
  );
}
