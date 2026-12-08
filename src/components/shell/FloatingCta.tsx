"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { trackContactClick } from "@/lib/analytics";

export function FloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const wideScreen = window.innerWidth >= 1536;
      const scrolledPastHero = window.scrollY > 220;
      setVisible(wideScreen || scrolledPastHero);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <motion.aside
      aria-label="Quick Call and WhatsApp Widget"
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 18,
        scale: visible ? 1 : 0.92,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className={`hidden md:flex fixed bottom-6 lg:bottom-28 right-5 xl:right-6 z-40 flex-col items-end gap-3 ${
        visible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Call Button */}
      <a
        href={HOTEL.phoneHref}
        aria-label={`Call ${HOTEL.phoneDisplay}`}
        onClick={() => trackContactClick("phone", "floating_cta_desktop")}
        className="group flex items-center gap-2.5"
      >
        <span className="inline-flex items-center rounded-full bg-[#0B2239]/92 backdrop-blur-md border border-white/15 px-3 py-1.5 text-xs font-semibold text-white shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
          Call {HOTEL.phoneDisplay}
        </span>
        <span className="flex h-13 w-13 items-center justify-center rounded-full bg-[#0B2239] text-[#C9973E] border border-[#C9973E]/45 shadow-[0_10px_28px_rgba(11,34,57,0.38)] group-hover:bg-[#13314f] group-hover:scale-105 active:scale-95 transition">
          <IoCall className="h-6 w-6" aria-hidden="true" />
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={() => trackContactClick("whatsapp", "floating_cta_desktop")}
        className="group relative flex items-center gap-2.5"
      >
        <span className="inline-flex items-center rounded-full bg-[#071829]/92 backdrop-blur-md border border-white/15 px-3 py-1.5 text-xs font-semibold text-white shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
          WhatsApp Reception
        </span>
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] border border-white/30 group-hover:bg-[#20bd5a] group-hover:scale-105 active:scale-95 transition">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping [animation-duration:2.8s]"
          />
          <FaWhatsapp className="relative h-7 w-7" aria-hidden="true" />
        </span>
      </a>
    </motion.aside>
  );
}
