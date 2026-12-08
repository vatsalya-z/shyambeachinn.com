"use client";

import React from "react";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import { getRelatedPages } from "@/lib/seo/internalLinks";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/motion/MotionReveal";

interface RelatedPagesProps {
  currentPath: string;
}

export function RelatedPages({ currentPath }: RelatedPagesProps) {
  const pages = getRelatedPages(currentPath);

  if (pages.length === 0) return null;

  return (
    <section
      aria-labelledby="related-pages-heading"
      className="bg-white border-t border-[#E7E1D6] py-10 sm:py-14 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <SectionHeader
          id="related-pages-heading"
          eyebrow="Explore Shyam Beach Inn"
          heading="Continue Planning Your Puri Stay"
          subtitle="Navigate directly to our room tariffs, property photo gallery, amenities, or 24/7 front desk contact details."
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
          {pages.map((page) => (
            <StaggerItem key={page.href} className="h-full flex">
              <Link
                href={page.href}
                className="group flex w-full flex-col justify-between rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-4 sm:p-5 hover:-translate-y-1 hover:border-[#0F6D72] hover:bg-white hover:shadow-md active:scale-[0.985] transition-all duration-300"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#0F6D72]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0F6D72]">
                    {page.badge}
                  </span>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#0B2239] group-hover:text-[#0F6D72] transition-colors">
                    {page.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#526273] leading-relaxed">
                    {page.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F6D72]">
                  <span>{page.anchorLabel}</span>
                  <IoArrowForward
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
