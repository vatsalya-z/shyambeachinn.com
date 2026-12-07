"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { FaCalendarCheck } from "react-icons/fa";
import {
  IoChevronBack,
  IoChevronForward,
  IoClose,
  IoExpand,
} from "react-icons/io5";
import type { GalleryItem } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Exterior",
  "Sea View",
  "Rooms",
  "Dining",
  "Lobby & Hall",
];

interface GalleryClientProps {
  images: GalleryItem[];
}

export function GalleryClient({ images }: GalleryClientProps) {
  const { openBookingSheet } = useBooking();
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visibleImages =
    category === "All"
      ? images
      : images.filter((img) => img.category === category);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx - 1 + visibleImages.length) % visibleImages.length
    );
  }, [visibleImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx + 1) % visibleImages.length
    );
  }, [visibleImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? visibleImages[lightboxIndex] : null;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Native 3x2 Filter Grid on Mobile + Desktop Horizontal Chips */}
      <div className="grid grid-cols-3 gap-1.5 md:flex md:items-center md:gap-2 pb-3 mb-6">
        {CATEGORIES.map((cat) => {
          const count =
            cat === "All"
              ? images.length
              : images.filter((i) => i.category === cat).length;
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIndex(null);
              }}
              className={`relative shrink-0 rounded-full px-2 md:px-4 py-2 text-[11px] md:text-sm font-semibold text-center truncate transition-colors active:scale-95 cursor-pointer ${
                active
                  ? "text-white"
                  : "bg-white border border-[#E7E1D6] text-[#526273] hover:border-[#0F6D72]"
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#0B2239] shadow-xs -z-10"
                />
              ) : null}
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Responsive 2-Col Mobile Photo Grid + 3/4-Col Desktop Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5 md:gap-4 overflow-x-clip"
      >
        <AnimatePresence mode="popLayout">
          {visibleImages.map((img, idx) => (
            <motion.button
              key={img.id}
              layout
              initial={{
                opacity: 0,
                x: idx % 2 === 0 ? -18 : 18,
                y: 12,
                scale: 0.95,
              }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              transition={{
                duration: 0.36,
                delay: Math.min(idx * 0.025, 0.3),
                ease: [0.22, 1, 0.36, 1],
              }}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0B2239]/5 border border-[#E7E1D6] hover:border-[#C9973E]/60 text-left focus:outline-none focus:ring-2 focus:ring-[#0F6D72] cursor-pointer shadow-2xs hover:shadow-lg transition-[box-shadow,border-color] duration-300"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 48vw, (max-width: 1200px) 32vw, 24vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-2.5 right-2.5 hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <IoExpand className="h-4 w-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3 text-white sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <span className="inline-block rounded-full bg-[#C9973E] px-2 py-0.5 text-[10px] font-bold text-[#0B2239] mb-1">
                  {img.category}
                </span>
                <p className="line-clamp-2 text-[11px] sm:text-xs font-medium leading-snug">
                  {img.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Fullscreen Native Lightbox with Touch Swipe */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#081523]/95 backdrop-blur-md text-white"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (delta > 50) showPrev();
              if (delta < -50) showNext();
              touchStartX.current = null;
            }}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#C9973E] px-2.5 py-0.5 text-xs font-bold text-[#0B2239]">
                  {activePhoto.category}
                </span>
                <span className="text-xs text-white/75">
                  {lightboxIndex + 1} / {visibleImages.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    closeLightbox();
                    openBookingSheet();
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0F6D72] px-3.5 text-xs font-semibold text-white cursor-pointer"
                >
                  <FaCalendarCheck className="h-3.5 w-3.5" />
                  Book Stay
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo lightbox"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  <IoClose className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8">
              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0.4, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22 }}
                className="relative h-full w-full max-w-5xl max-h-[72vh]"
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </motion.div>

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 border border-white/15 hover:bg-black/80 cursor-pointer"
              >
                <IoChevronBack className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 border border-white/15 hover:bg-black/80 cursor-pointer"
              >
                <IoChevronForward className="h-6 w-6" />
              </button>
            </div>

            {/* Caption Footer */}
            <div className="px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] border-t border-white/10 text-center">
              <p className="text-sm font-medium text-white max-w-2xl mx-auto">
                {activePhoto.caption}
              </p>
              <p className="mt-1 text-[11px] text-white/60">
                Swipe left/right or use arrow keys to browse verified GMB photos
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
