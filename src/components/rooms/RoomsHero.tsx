"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CoastalWaveDivider } from "@/components/motion/MotionPrimitives";

const ROOMS_HERO_IMAGE = "/images/rooms/shyam_beach_inn_rooms_hero.jpg";
const ROOMS_HERO_ALT =
  "Luxury sea-view room and balcony overlooking Puri Beach at Shyam Beach Inn";

export function RoomsHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Rooms and Family Suites at Shyam Beach Inn"
      className="relative overflow-hidden bg-[#06162B] text-white min-h-[430px] sm:min-h-[470px] md:min-h-[540px] lg:min-h-[calc(100svh-73px)] lg:max-h-[760px] flex flex-col justify-between"
    >
      {/* Full-Res Single HD Background Image */}
      <div className="absolute inset-0">
        <Image
          src={ROOMS_HERO_IMAGE}
          alt={ROOMS_HERO_ALT}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-center"
        />

        {/* Subtle Left Navy Gradient (keeps ocean balcony & bed bright and clear on the right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-[52%] lg:w-[46%] bg-gradient-to-r from-[#06162B]/84 via-[#071B34]/46 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none md:hidden absolute inset-0 bg-gradient-to-r from-[#06162B]/86 via-[#071B34]/66 to-[#06162B]/32"
        />
      </div>

      {/* Compact Left-Aligned Editorial Block */}
      <div className="relative z-10 flex-1 flex items-center px-6 sm:px-8 md:pl-[7%] xl:pl-[7.5%] md:pr-8 py-14 md:py-16 lg:pb-24">
        <div className="w-full max-w-[360px] md:max-w-[400px] lg:max-w-[430px] flex flex-col items-start text-left">
          {/* Eyebrow */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D9AD62] mb-3"
          >
            SHYAM BEACH INN · 4.9★ RATED
          </motion.p>

          {/* Compact Editorial 2-Line Heading */}
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-display font-medium text-[#F8F5EF] text-[38px] sm:text-[44px] md:text-[50px] lg:text-[58px] xl:text-[64px] leading-[1.08] tracking-[-0.01em] drop-shadow-[0_4px_20px_rgba(6,22,43,0.45)]"
          >
            <span className="block">Rooms &amp;</span>
            <span className="block italic font-normal text-[#D9AD62]">
              Family Suites
            </span>
          </motion.h1>

          {/* Champagne-Gold Decorative Divider */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { width: 0, opacity: 0 }}
            animate={{ width: 55, opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-[2px] bg-[#D6AD62] my-5"
          />

          {/* Compact Description */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-sans font-normal text-[14px] sm:text-[15px] lg:text-[17px] leading-[1.68] text-[#F0EAE0] max-w-[370px] drop-shadow-[0_2px_12px_rgba(6,22,43,0.4)]"
          >
            Newly built AC rooms, glass balconies &amp; spacious 3/4-bed family suites steps from Golden Beach.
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
