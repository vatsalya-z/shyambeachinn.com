"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IoArrowForward, IoChevronDown } from "react-icons/io5";
import type { FaqItem } from "@/data/hotel";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/sections/SectionHeader";

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  eyebrow?: string;
  subtitle?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function FaqAccordion({
  items,
  heading = "Frequently Asked Questions",
  eyebrow = "Quick Direct Answers",
  subtitle,
  ctaHref,
  ctaLabel,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();
  const baseId = useId();

  return (
    <section
      aria-labelledby={`${baseId}-faq-heading`}
      className="bg-[#FAF8F4] py-10 sm:py-14 md:py-20"
    >
      <div className="mx-auto max-w-4xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id={`${baseId}-faq-heading`}
          eyebrow={eyebrow}
          heading={heading}
          subtitle={subtitle}
        />

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const triggerId = `${baseId}-faq-btn-${idx}`;
            const panelId = `${baseId}-faq-panel-${idx}`;

            return (
              <div
                key={item.question}
                className="rounded-2xl bg-white border border-[#E7E1D6] overflow-hidden shadow-2xs transition-colors hover:border-[#0F6D72]/45"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 sm:py-4 text-left text-xs sm:text-base font-semibold text-[#0B2239] hover:bg-[#FAF8F4]/70 focus-visible:outline-2 -outline-offset-2 focus-visible:outline-[#0F6D72] transition cursor-pointer touch-manipulation"
                  >
                    <span>{item.question}</span>
                    <IoChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#0F6D72] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={
                        shouldReduceMotion ? false : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        shouldReduceMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2.5 sm:pt-3 text-xs sm:text-[15px] text-[#526273] leading-relaxed border-t border-[#E7E1D6]/70">
                        {item.answer}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {ctaHref && ctaLabel ? (
          <Reveal className="mt-8 md:mt-12 flex justify-center">
            <Link
              href={ctaHref}
              className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 sm:px-7 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#0F6D72] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6D72] transition touch-manipulation"
            >
              <span>{ctaLabel}</span>
              <IoArrowForward
                className="h-4 w-4 text-[#C9973E] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
