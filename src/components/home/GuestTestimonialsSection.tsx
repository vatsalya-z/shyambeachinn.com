"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { FaCheckCircle, FaStar } from "react-icons/fa";
import {
  IoChevronBack,
  IoChevronForward,
  IoOpenOutline,
} from "react-icons/io5";
import { HOTEL, REVIEWS } from "@/data/hotel";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function GuestTestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const rafRef = useRef<number | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getNearestSlideIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 0;
    const slides = Array.from(track.children) as HTMLElement[];
    const trackLeft = track.getBoundingClientRect().left;

    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    slides.forEach((slide, idx) => {
      const dist = Math.abs(slide.getBoundingClientRect().left - trackLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    return closestIdx;
  }, []);

  const scrollToSlide = useCallback((targetIdx: number) => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;

    const total = REVIEWS.length;
    const normalized = ((targetIdx % total) + total) % total;
    const targetEl = track.children[normalized] as HTMLElement | undefined;
    if (!targetEl) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setActiveIndex(normalized);
    track.scrollTo({
      left: targetEl.offsetLeft - track.offsetLeft,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const nearest = getNearestSlideIndex();
        setActiveIndex((prev) => (prev === nearest ? prev : nearest));
      });

      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      settleTimerRef.current = setTimeout(() => {
        const settled = getNearestSlideIndex();
        setActiveIndex(settled);
        setAnnouncement(
          `Showing review ${settled + 1} of ${REVIEWS.length} by ${REVIEWS[settled]?.author ?? "Guest"}`
        );
      }, 160);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
  }, [getNearestSlideIndex]);

  const handlePrev = () => scrollToSlide(activeIndex - 1);
  const handleNext = () => scrollToSlide(activeIndex + 1);

  return (
    <section
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
      className="bg-white border-y border-[#E7E1D6] py-10 sm:py-14 md:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="testimonials-heading"
          eyebrow="Verified Google Business Profile Reviews"
          heading="Guest Experience & Testimonials"
          subtitle={`Rated ${HOTEL.rating.value} out of 5 across ${HOTEL.rating.count} verified Google reviews — swipe or slide through authentic feedback from families, couples, and temple pilgrims who stayed at Shyam Beach Inn.`}
        />

        {/* Slider Wrapper */}
        <Reveal className="relative">
          {/* Desktop Left/Right Floating Controls */}
          <div className="hidden lg:flex pointer-events-none absolute -inset-x-5 top-1/2 -translate-y-1/2 z-10 items-center justify-between">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous guest review"
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#0B2239] text-[#C9973E] border border-[#C9973E]/35 shadow-md hover:bg-[#0F6D72] hover:text-white hover:border-[#0F6D72] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer"
            >
              <IoChevronBack className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next guest review"
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#0B2239] text-[#C9973E] border border-[#C9973E]/35 shadow-md hover:bg-[#0F6D72] hover:text-white hover:border-[#0F6D72] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer"
            >
              <IoChevronForward className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Native Horizontal Scroll-Snap Slider Track */}
          <div
            ref={trackRef}
            tabIndex={0}
            role="group"
            aria-label="Verified guest review slides"
            className="no-scrollbar flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory overscroll-x-contain py-2 px-0.5 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6D72]"
          >
            {REVIEWS.map((review, idx) => (
              <article
                key={review.author}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${REVIEWS.length}`}
                className="snap-start shrink-0 basis-[82%] sm:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)] flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-[#FAF8F4] border border-[#E7E1D6] p-4 sm:p-6 shadow-2xs hover:border-[#C9973E]/60 hover:bg-white hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} star review`}
                    >
                      {Array.from({ length: review.rating }).map((_, sIdx) => (
                        <FaStar
                          key={sIdx}
                          className="h-3.5 w-3.5 text-[#FBBC05]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#526273]">
                      {review.dateText}
                    </span>
                  </div>

                  <blockquote className="mt-4 text-sm text-[#12202E] leading-relaxed">
                    “{review.quote}”
                  </blockquote>

                  {review.highlights && review.highlights.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {review.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white border border-[#E7E1D6] px-2.5 py-0.5 text-[11px] font-medium text-[#0F6D72]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#E7E1D6] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0B2239] truncate">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#526273] truncate">
                      {review.badge
                        ? `${review.badge} · ${review.tripType || "Verified Guest"}`
                        : review.tripType || "Verified Google Review"}
                    </p>
                  </div>
                  <FaCheckCircle
                    className="h-4 w-4 text-[#16A34A] shrink-0"
                    aria-label="Verified Google Reviewer"
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Screen-Reader Polite Slide Announcement */}
          <p className="sr-only" role="status" aria-live="polite">
            {announcement}
          </p>

          {/* Slider Pagination Dots + Mobile/Tablet Prev/Next Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous guest review"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F4] border border-[#E7E1D6] text-[#0B2239] hover:border-[#0F6D72] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer"
            >
              <IoChevronBack className="h-4 w-4" aria-hidden="true" />
            </button>

            <nav
              aria-label="Choose a guest review slide"
              className="flex items-center justify-center gap-1"
            >
              {REVIEWS.map((review, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={review.author}
                    type="button"
                    aria-label={`Go to review ${idx + 1} by ${review.author}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => scrollToSlide(idx)}
                    className="group flex h-7 min-w-7 items-center justify-center px-1 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F6D72] rounded-full cursor-pointer"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-7 bg-[#0B2239]"
                          : "w-2.5 bg-[#E7E1D6] group-hover:bg-[#0F6D72]/60"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next guest review"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F4] border border-[#E7E1D6] text-[#0B2239] hover:border-[#0F6D72] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer"
            >
              <IoChevronForward className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Centered Section CTA Button */}
        <Reveal className="mt-8 md:mt-10 flex justify-center">
          <a
            href={HOTEL.gmbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
          >
            <FaStar className="h-4 w-4 text-[#FBBC05]" aria-hidden="true" />
            <span>Read More Reviews on Google</span>
            <IoOpenOutline
              className="h-4 w-4 text-white/80"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
