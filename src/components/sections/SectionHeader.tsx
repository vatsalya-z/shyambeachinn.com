"use client";

import React from "react";
import {
  EditorialHeadline,
  Reveal,
} from "@/components/motion/MotionPrimitives";

interface SectionHeaderProps {
  id?: string;
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  id,
  eyebrow,
  heading,
  subtitle,
  theme = "light",
  className = "mb-7 sm:mb-9 md:mb-12",
}: SectionHeaderProps) {
  const isDark = theme === "dark";

  return (
    <Reveal className={`mx-auto max-w-3xl text-center ${className}`}>
      {eyebrow ? (
        <p
          className={`text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] ${
            isDark ? "text-[#C9973E]" : "text-[#0F6D72]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2
        id={id}
        className={`mt-1.5 sm:mt-2 font-display text-[26px] sm:text-4xl lg:text-[2.65rem] font-bold leading-tight ${
          isDark ? "text-white" : "text-[#0B2239]"
        }`}
      >
        <EditorialHeadline segments={[{ text: heading }]} />
      </h2>

      <div
        aria-hidden="true"
        className="mx-auto my-3 sm:my-4 flex items-center justify-center gap-2"
      >
        <span className="h-[2px] w-8 sm:w-10 bg-[#C9973E]" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#C9973E]" />
        <span className="h-[2px] w-8 sm:w-10 bg-[#C9973E]" />
      </div>

      {subtitle ? (
        <p
          className={`mx-auto max-w-2xl text-xs sm:text-base leading-relaxed px-1 sm:px-0 ${
            isDark ? "text-white/80" : "text-[#526273]"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
