"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IoChevronDown } from "react-icons/io5";
import type { FaqItem } from "@/data/hotel";
import {
  EditorialHeadline,
  Reveal,
} from "@/components/motion/MotionPrimitives";

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  eyebrow?: string;
}

export function FaqAccordion({
  items,
  heading = "Frequently Asked Questions",
  eyebrow = "Quick Direct Answers",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <Reveal className="text-center mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
          <EditorialHeadline segments={[{ text: heading }]} />
        </h2>
      </Reveal>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="rounded-2xl bg-white border border-[#E7E1D6] overflow-hidden shadow-2xs"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-[#0B2239] hover:bg-[#FAF8F4]/70 transition cursor-pointer"
              >
                <span>{item.question}</span>
                <IoChevronDown
                  className={`h-5 w-5 shrink-0 text-[#0F6D72] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 pt-2 text-sm text-[#526273] leading-relaxed border-t border-[#E7E1D6]/60">
                      {item.answer}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
