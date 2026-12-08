"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { IoChevronDown, IoPause, IoPlay } from "react-icons/io5";
import { CoastalWaveDivider } from "@/components/motion/MotionPrimitives";
import {
  WebGLGlassShatter,
  type GlassShatterSlide,
} from "@/components/motion/WebGLGlassShatter";
import {
  ensureGsapRegistered,
  gsap,
  MOTION_MEDIA,
  prefersReducedMotion,
} from "@/lib/motion/gsapConfig";

export interface HeroStat {
  label: string;
  value: string;
}

interface PremiumHeroProps {
  slides: GlassShatterSlide[];
  eyebrow: string;
  badge?: React.ReactNode;
  title: React.ReactNode;
  description: React.ReactNode;
  actions?: React.ReactNode;
  stats?: HeroStat[];
  bottomSlot?: React.ReactNode;
  waveFill?: string;
}

export function PremiumHero({
  slides,
  eyebrow,
  badge,
  title,
  description,
  actions,
  stats,
  bottomSlot,
  waveFill = "#FAF8F4",
}: PremiumHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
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
          yPercent: 11,
          scale: 1.05,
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

  const activeSlide = slides[activeIndex] || slides[0];

  function selectSlide(idx: number) {
    setRequestedIndex((prev) => ({ index: idx, nonce: (prev?.nonce ?? 0) + 1 }));
  }

  return (
    <section
      ref={heroSectionRef}
      className="relative overflow-hidden bg-[#071829] text-white md:min-h-[calc(100svh-73px)] md:max-h-[760px] lg:max-h-[820px] flex flex-col justify-between"
    >
      {/* FULL-SCREEN HERO BACKGROUND (Single Image or WebGL 3D Glass Shatter) */}
      <div ref={heroBackdropRef} className="absolute inset-0 will-change-transform">
        {slides.length === 1 ? (
          <Image
            src={activeSlide.desktopSrc}
            alt={activeSlide.alt}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-[72%_center] md:object-center"
          />
        ) : (
          <WebGLGlassShatter
            slides={slides}
            autoIntervalMs={5000}
            shatterDurationMs={1400}
            paused={paused}
            interactive
            requestedIndex={requestedIndex}
            onSlideChange={setActiveIndex}
            priority
          />
        )}
        {/* Readability Scrims: clear vivid upper/right photography, deep navy text legibility */}
        <div className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-r from-[#071829]/90 via-[#071829]/52 to-[#071829]/12" />
        <div className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-t from-[#071829]/92 via-transparent to-[#071829]/40" />
        <div className="pointer-events-none md:hidden absolute inset-0 bg-gradient-to-b from-[#071829]/75 via-[#071829]/65 to-[#071829]/95" />
      </div>

      {/* FOREGROUND OVERLAY (pointer-events-none wrapper lets clicks shatter glass anywhere) */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 md:pt-7 pb-4 md:pb-6 lg:pb-24 flex-1 flex flex-col justify-between gap-4 md:gap-5">
        {/* Top Interactive Slide Bar (only shown when multiple slides exist) */}
        {slides.length > 1 ? (
          <div className="flex items-center justify-between gap-2">
            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#071829]/78 backdrop-blur-md border border-white/18 px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-white min-w-0 max-w-[60%] sm:max-w-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E7B75F] shrink-0" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeSlide.caption}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="truncate"
                >
                  {activeIndex + 1}/{slides.length} · {activeSlide.caption}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="pointer-events-auto shrink-0 flex items-center gap-2 rounded-full bg-[#071829]/78 backdrop-blur-md border border-white/18 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] font-medium text-white">
              <span className="hidden sm:inline text-white/85">
                Click photo to shatter
              </span>
              <span className="hidden sm:inline text-white/30">|</span>
              <div
                className="flex items-center gap-1.5"
                role="group"
                aria-label="Hero slide selector"
              >
                {slides.map((s, idx) => (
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
                className="ml-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/12 hover:bg-white/25 transition cursor-pointer"
              >
                {paused ? (
                  <IoPlay className="h-3 w-3 text-[#E7B75F]" />
                ) : (
                  <IoPause className="h-3 w-3 text-white" />
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="h-2" />
        )}

        {/* Main Editorial Hero Block (Centered on Mobile, Lower-Left on Desktop) */}
        <div className="my-auto py-2 md:py-4 max-w-3xl mx-auto md:mx-0 text-center md:text-left space-y-3 sm:space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex flex-wrap items-center justify-center md:justify-start gap-2.5"
          >
            {badge}
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7B75F] drop-shadow-xs">
              {eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[30px] sm:text-4xl lg:text-[3.35rem] font-bold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]"
          >
            {title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-[13px] sm:text-base lg:text-[17px] text-white/92 leading-relaxed max-w-2xl mx-auto md:mx-0 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
          >
            {description}
          </motion.div>

          {actions ? (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 pt-0.5"
            >
              {actions}
            </motion.div>
          ) : null}

          {stats && stats.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-1 max-w-lg mx-auto md:mx-0"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-[#071829]/76 backdrop-blur-md border border-white/18 px-2.5 sm:px-3 py-2 sm:py-2.5"
                >
                  <p className="text-xs sm:text-sm font-bold text-[#E7B75F]">
                    {s.value}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-white/80 truncate">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          ) : null}
        </div>

        {bottomSlot ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto"
          >
            {bottomSlot}
          </motion.div>
        ) : (
          <div className="hidden md:flex items-center justify-center gap-2 pt-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/60">
            <span>Scroll to Explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex text-[#E7B75F]"
            >
              <IoChevronDown className="h-3.5 w-3.5" />
            </motion.span>
          </div>
        )}
      </div>

      {/* Animated Coastal Wave Divider */}
      <div className="relative z-10">
        <CoastalWaveDivider fill={waveFill} />
      </div>
    </section>
  );
}
