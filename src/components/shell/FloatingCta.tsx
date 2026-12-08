"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { trackContactClick } from "@/lib/analytics";

export function FloatingCta() {
  const whatsappHref = getWhatsAppUrl(
    "Hello Shyam Beach Inn Puri, I would like to enquire about room availability and direct booking tariffs."
  );

  return (
    <aside
      aria-label="Quick Call and WhatsApp Contact"
      className="hidden md:flex fixed bottom-6 lg:bottom-24 right-5 xl:right-6 z-40 flex-col items-end gap-3"
    >
      {/* Floating Call CTA Button */}
      <a
        href={HOTEL.phoneHref}
        aria-label={`Call ${HOTEL.phoneDisplay}`}
        className="group relative flex items-center justify-end focus-visible:outline-none"
      >
        

        <span className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#0B2239] text-[#C9973E] border border-[#C9973E]/45 shadow-[0_8px_24px_rgba(11,34,57,0.28)] group-hover:bg-[#0F6D72] group-hover:text-white group-hover:border-[#0F6D72] group-hover:scale-105 active:scale-95 group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-[#0B2239] transition-all duration-200">
          <IoCall className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        </span>
      </a>

      {/* Official Standard WhatsApp Brand Green (#25D366) Circular Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex items-center justify-end focus-visible:outline-none"
      >
        

        <span className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(11,34,57,0.24)] group-hover:bg-[#20bd5a] group-hover:scale-105 active:scale-95 group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-[#25D366] transition-all duration-200">
          <FaWhatsapp className="h-7 w-7 text-white" aria-hidden="true" />
        </span>
      </a>
    </aside>
  );
}
