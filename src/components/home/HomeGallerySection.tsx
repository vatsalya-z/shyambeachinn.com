"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCalendarCheck } from "react-icons/fa";
import {
  IoArrowForward,
  IoChevronBack,
  IoChevronForward,
  IoClose,
  IoExpand,
} from "react-icons/io5";
import type { GalleryItem } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  Reveal,
  StaggerContainer,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

// Curated 6 crisp landscape photographs strictly showcasing the Hotel & Guest Rooms
const HOME_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "home-gal-facade",
    src: "/images/exterior/night-facade-signboard.jpg",
    alt: "Shyam Beach Inn illuminated evening facade and entrance signboard in Baliapanda, Puri",
    caption:
      "Illuminated Shyam Beach Inn exterior with warm timber entrance & tropical planters",
    category: "Exterior",
    aspect: "landscape",
  },
  {
    id: "home-gal-lobby",
    src: "/images/about/shyam_beach_inn_about_hero.jpg",
    alt: "Modern warm marble reception desk and guest lounge at Shyam Beach Inn Puri",
    caption:
      "Warm marble reception desk & comfortable guest waiting lounge at Shyam Beach Inn",
    category: "Lobby & Hall",
    aspect: "landscape",
  },
  {
    id: "home-gal-deluxe-king",
    src: "/images/rooms/deluxe-king-lounge.jpg",
    alt: "Deluxe King Room with blue-gold marble wall, loveseat and wardrobe at Shyam Beach Inn",
    caption:
      "Deluxe King AC Room with blue-gold marble wall, dark wood wardrobe & loveseat",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "home-gal-exec-deluxe",
    src: "/images/rooms/deluxe-blue-gold-suite.jpg",
    alt: "Executive Balcony Deluxe Room with recessed cove lighting and drapes at Shyam Beach Inn",
    caption:
      "Executive Deluxe AC Bedroom with recessed LED cove lighting, drapes & lounge corner",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "home-gal-triple-family",
    src: "/images/rooms/triple-gold-marble.jpg",
    alt: "Triple Family AC Room with double bed, single bed and marble accent wall at Shyam Beach Inn",
    caption:
      "Triple Family AC Room featuring 1 double bed + 1 single bed & plush sofa seating",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "home-gal-quad-suite",
    src: "/images/rooms/family-twin-double.jpg",
    alt: "4-Bed Family Suite with two full double beds and circular cove lighting at Shyam Beach Inn",
    caption:
      "Spacious 4-Bed Family Suite with twin double beds & circular LED cove ceiling",
    category: "Rooms",
    aspect: "landscape",
  },
];

export function HomeGallerySection() {
  const { openBookingSheet } = useBooking();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  const openLightbox = useCallback((idx: number) => {
    setLightboxIndex(idx);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null
        ? null
        : (idx - 1 + HOME_GALLERY_ITEMS.length) % HOME_GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx + 1) % HOME_GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? HOME_GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      aria-labelledby="home-gallery-heading"
      className="bg-white border-y border-[#E7E1D6] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="home-gallery-heading"
          eyebrow="Authentic Property Photography"
          heading="Hotel Gallery"
          subtitle="Explore verified photographs of Shyam Beach Inn's illuminated exterior, welcoming reception lounge, and newly constructed AC rooms and family suites."
        />

        {/* Mobile-Native 2x3 Photo Grid -> Desktop 3x2 Grid */}
        <StaggerContainer
          stagger={0.07}
          className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6"
        >
          {HOME_GALLERY_ITEMS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openLightbox(idx)}
              aria-label={`Open full preview: ${photo.caption}`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0B2239]/5 border border-[#E7E1D6] hover:border-[#C9973E]/65 text-left shadow-2xs hover:shadow-lg hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition-all duration-300 cursor-pointer touch-manipulation"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 48vw, 32vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Top Category Badge & Expand Icon (Solid Fills Only) */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2 sm:p-3 pointer-events-none">
                <span className="rounded-full bg-[#0B2239]/90 px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-semibold text-white border border-white/15">
                  {photo.category}
                </span>
                <span className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-[#0B2239]/85 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <IoExpand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              {/* Solid Dark Readability Caption Strip */}
              <div className="absolute inset-x-0 bottom-0 bg-[#071829]/88 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 text-white sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-300 pointer-events-none">
                <p className="line-clamp-1 sm:line-clamp-2 text-[10px] sm:text-xs font-medium leading-snug">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </StaggerContainer>

        {/* Centered Section CTA Button */}
        <Reveal className="mt-8 md:mt-12 flex justify-center">
          <Link
            href="/gallery"
            className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <span>Explore Full Photo Gallery</span>
            <IoArrowForward
              className="h-4 w-4 text-[#C9973E] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>

      {/* Native Accessible Modal Dialog Lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby="home-lightbox-heading"
        onClose={() => setLightboxIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeLightbox();
          }
        }}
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
        className="gallery-lightbox-dialog m-0 h-dvh max-h-none w-screen max-w-none bg-[#071829]/95 p-0 text-white"
      >
        {activePhoto && lightboxIndex !== null ? (
          <div className="flex h-full w-full flex-col">
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/12">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="rounded-full bg-[#C9973E] px-2.5 py-0.5 text-xs font-bold text-[#0B2239] shrink-0">
                  {activePhoto.category}
                </span>
                <h2
                  id="home-lightbox-heading"
                  className="truncate text-xs sm:text-sm font-semibold text-white/90"
                >
                  {activePhoto.caption}
                </h2>
                <span className="text-xs text-white/65 shrink-0">
                  ({lightboxIndex + 1} / {HOME_GALLERY_ITEMS.length})
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    closeLightbox();
                    openBookingSheet();
                  }}
                  className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full bg-[#C9973E] px-3.5 text-xs font-bold text-[#0B2239] hover:bg-[#d8a74e] transition cursor-pointer"
                >
                  <FaCalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Book Stay</span>
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close image preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12 hover:bg-white/22 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition cursor-pointer"
                >
                  <IoClose className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center p-4 sm:p-8"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeLightbox();
              }}
            >
              <div className="relative h-full w-full max-w-5xl max-h-[72vh]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous gallery photo"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#0B2239]/90 border border-white/20 hover:bg-[#0F6D72] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition cursor-pointer"
              >
                <IoChevronBack className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next gallery photo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#0B2239]/90 border border-white/20 hover:bg-[#0F6D72] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition cursor-pointer"
              >
                <IoChevronForward className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="px-4 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] border-t border-white/12 text-center">
              <p className="text-xs sm:text-sm font-medium text-white max-w-2xl mx-auto">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
