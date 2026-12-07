"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Droplets, Sparkles } from "lucide-react";
import { CoastalWaveDivider } from "@/components/motion/MotionPrimitives";
import { WebGLWaterRipple } from "@/components/motion/WebGLWaterRipple";

export interface HeroStat {
  label: string;
  value: string;
}

interface PremiumHeroProps {
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  imageCaption: string;
  imageSubcaption?: string;
  eyebrow: string;
  badge?: React.ReactNode;
  title: React.ReactNode;
  description: React.ReactNode;
  actions: React.ReactNode;
  stats?: HeroStat[];
  bottomSlot?: React.ReactNode;
  waveFill?: string;
}

export function PremiumHero({
  desktopImage,
  mobileImage,
  imageAlt,
  imageCaption,
  imageSubcaption,
  eyebrow,
  badge,
  title,
  description,
  actions,
  stats,
  bottomSlot,
  waveFill = "#FAF8F4",
}: PremiumHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backdropY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0px", "20px"]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#071829] text-white"
    >
      {/* Ambient Coastal Aura Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#0F6D72]/30 blur-[100px] animate-aura"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#C9973E]/18 blur-[120px] animate-aura"
      />

      {/* Desktop Ambient Atmospheric Backdrop */}
      <motion.div
        aria-hidden="true"
        style={{ y: backdropY }}
        className="pointer-events-none hidden md:block absolute inset-0"
      >
        <Image
          src={desktopImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-22 scale-105 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071829] via-[#071829]/88 to-[#071829]/72" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071829] via-transparent to-[#071829]/60" />
      </motion.div>

      {/* MOBILE (< md): Edge-to-Edge Portrait Stage with WebGL Water Ripple */}
      <div className="relative md:hidden">
        <div className="relative aspect-[4/4.2] max-h-[410px] w-full overflow-hidden">
          <WebGLWaterRipple
            src={mobileImage}
            alt={imageAlt}
            priority
            sizes="100vw"
            ambientIntervalMs={2800}
            refractStrength={0.028}
            dropRadius={0.05}
            dropStrength={0.18}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#071829]/55 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071829] via-[#071829]/60 to-transparent" />

          <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071829]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-semibold text-white">
              <Sparkles className="h-3 w-3 text-[#C9973E]" />
              {imageCaption}
            </span>
          </div>
        </div>
      </div>

      {/* CONTENT CONTAINER */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 md:mt-0 pt-2 pb-6 md:pt-12 md:pb-10 lg:pt-14 lg:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="md:col-span-7 space-y-4 sm:space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5"
            >
              {badge}
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9973E]">
                {eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.07] tracking-tight text-white"
            >
              {title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl"
            >
              {description}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              {actions}
            </motion.div>

            {stats && stats.length > 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-2.5 pt-2 max-w-lg"
              >
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl bg-white/8 backdrop-blur-md border border-white/12 px-3 py-2.5"
                  >
                    <p className="text-xs sm:text-sm font-bold text-[#C9973E]">
                      {s.value}
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-white/75 truncate">
                      {s.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            ) : null}
          </div>

          {/* DESKTOP (>= md) Right Column: Framed Interactive WebGL Showcase */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block md:col-span-5"
          >
            <div className="relative rounded-[28px] p-1.5 bg-gradient-to-br from-[#C9973E]/55 via-white/15 to-[#0F6D72]/55 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[16/11] lg:aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#0B2239]">
                <WebGLWaterRipple
                  src={desktopImage}
                  alt={imageAlt}
                  priority
                  sizes="(max-width: 1024px) 42vw, 520px"
                  ambientIntervalMs={2700}
                  refractStrength={0.028}
                  dropRadius={0.042}
                  dropStrength={0.18}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#071829]/72 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-medium text-[#5EEAD4] flex items-center gap-1">
                  <Droplets className="h-3 w-3" />
                  Interactive Ripple
                </div>
                <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                  <div className="rounded-2xl bg-[#071829]/80 backdrop-blur-md border border-white/15 px-3.5 py-2">
                    <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#C9973E] shrink-0" />
                      {imageCaption}
                    </p>
                    {imageSubcaption ? (
                      <p className="text-[11px] text-white/75 mt-0.5">
                        {imageSubcaption}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {bottomSlot ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 lg:mt-9"
          >
            {bottomSlot}
          </motion.div>
        ) : null}
      </div>

      <CoastalWaveDivider fill={waveFill} />
    </section>
  );
}
