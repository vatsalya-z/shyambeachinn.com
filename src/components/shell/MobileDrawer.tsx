"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { FaCalendarCheck, FaStar, FaWhatsapp } from "react-icons/fa";
import {
  IoArrowForward,
  IoBed,
  IoCall,
  IoClose,
  IoHome,
  IoImages,
  IoInformationCircle,
  IoLocationSharp,
  IoOpenOutline,
  IoTime,
} from "react-icons/io5";
import { BrandCrest } from "@/components/icons/BrandIcons";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const DRAWER_ITEMS = [
  {
    href: "/",
    label: "Home",
    subtitle: "Seafront Overview & Highlights",
    icon: IoHome,
    color: "text-[#0F6D72]",
  },
  {
    href: "/rooms",
    label: "Rooms & Suites",
    subtitle: "4th/5th Floor Sea View & Family AC",
    icon: IoBed,
    color: "text-[#2563EB]",
  },
  {
    href: "/gallery",
    label: "Photo Gallery",
    subtitle: "32 Verified GMB Property Photos",
    icon: IoImages,
    color: "text-[#EA580C]",
  },
  {
    href: "/about",
    label: "About & Amenities",
    subtitle: "Heritage, Dining & Fact Sheet",
    icon: IoInformationCircle,
    color: "text-[#0284C7]",
  },
  {
    href: "/contact",
    label: "Contact & Directions",
    subtitle: "Reception, Landlines & Map",
    icon: IoCall,
    color: "text-[#16A34A]",
  },
];

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const pathname = usePathname();
  const { openBookingSheet } = useBooking();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
        >
          {/* Scrim Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#071829]/65 backdrop-blur-xs"
          />

          {/* Material 3 Modal Navigation Sheet (Right-anchored) */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-[84vw] max-w-[330px] flex-col bg-[#FAF8F4] rounded-l-[28px] shadow-[-16px_0_48px_rgba(7,24,41,0.38)] overflow-hidden"
          >
            {/* Midnight Coastal Brand Header */}
            <div className="bg-gradient-to-br from-[#071829] via-[#0B2239] to-[#0F6D72] px-5 pt-5 pb-5 text-white">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/12 border border-white/15 text-[#C9973E]">
                    <BrandCrest className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold leading-none">
                      {HOTEL.name}
                    </p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/70">
                      shyambeachinn.com
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/20 active:scale-95 transition"
                >
                  <IoClose className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={HOTEL.gmbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/15 px-3 py-1 text-[11px] font-semibold text-white"
                >
                  <FaStar className="h-3 w-3 text-[#FBBC05]" />
                  <span>3.9 ★ ({HOTEL.rating.count.toLocaleString("en-IN")})</span>
                </a>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/85">
                  <IoTime className="h-3 w-3 text-[#FBBF24]" />
                  {HOTEL.checkInTime} / {HOTEL.checkOutTime}
                </span>
              </div>
            </div>

            {/* Scrollable Body: Nav Items + Location Info */}
            <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-5">
              <nav aria-label="Mobile drawer menu" className="space-y-1">
                <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#526273]">
                  Explore Hotel
                </p>
                {DRAWER_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-2xl px-3.5 py-3 transition active:scale-[0.98] ${
                        active
                          ? "bg-[#0F6D72]/14 text-[#0B2239] border border-[#0F6D72]/20"
                          : "text-[#12202E] hover:bg-white"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? "bg-[#0F6D72] text-white"
                            : `bg-white border border-[#E7E1D6] ${item.color}`
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm leading-tight ${
                            active ? "font-bold text-[#0B2239]" : "font-semibold"
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[#526273] truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                      <IoArrowForward
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#0F6D72]" : "text-[#526273]/50"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Location & Direct Desk Card */}
              <div className="rounded-2xl bg-white border border-[#E7E1D6] p-4 space-y-2.5 text-xs">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F6D72]">
                  Location &amp; Reception
                </p>
                <div className="flex items-start gap-2 text-[#526273]">
                  <IoLocationSharp className="h-4 w-4 text-[#EA4335] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#12202E] font-medium leading-snug">
                      {HOTEL.address.full}
                    </p>
                    <p className="text-[11px] mt-0.5">
                      Plus Code: {HOTEL.address.plusCode}
                    </p>
                  </div>
                </div>
                <p className="text-[11px] text-[#526273]">
                  Landlines: {HOTEL.landlines.join(" / ")}
                </p>
                <a
                  href={HOTEL.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA4335] pt-0.5"
                >
                  Open Google Maps Directions
                  <IoOpenOutline className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Pinned Safe-Area Action Footer */}
            <div className="border-t border-[#E7E1D6] bg-white px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] space-y-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openBookingSheet();
                }}
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-4 text-sm font-semibold text-white shadow-xs active:scale-[0.98] transition"
              >
                <FaCalendarCheck className="h-4 w-4 text-[#C9973E]" />
                Book Direct Inquiry
              </button>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#128C7E] text-xs font-semibold text-white active:scale-[0.98] transition"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366] bg-white rounded-full p-[1px]" />
                  WhatsApp
                </a>
                <a
                  href={HOTEL.phoneHref}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] text-xs font-semibold text-[#0B2239] active:scale-[0.98] transition"
                >
                  <IoCall className="h-3.5 w-3.5 text-[#0284C7]" />
                  {HOTEL.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
