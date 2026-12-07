"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck2, Download, MessageCircle, Phone, X } from "lucide-react";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { useBooking } from "@/components/booking/BookingProvider";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function FloatingCta() {
  const { openBookingSheet } = useBooking();
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissedInstall, setDismissedInstall] = useState(false);
  const [showMobileFab, setShowMobileFab] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);

    const onScroll = () => {
      setShowMobileFab(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  async function handleInstall() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  return (
    <>
      {/* Android Chrome PWA Install Banner when eligible */}
      {installPrompt && !dismissedInstall ? (
        <div className="fixed bottom-[82px] left-3 right-3 z-30 md:hidden flex items-center justify-between gap-2 rounded-2xl bg-[#0B2239] px-3.5 py-2.5 text-white shadow-xl border border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate">
              Install Dreamland Puri App
            </p>
            <p className="text-[11px] text-white/75 truncate">
              Quick rooms, beach map & direct booking
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleInstall}
              className="inline-flex items-center gap-1 rounded-full bg-[#C9973E] px-3 py-1.5 text-xs font-bold text-[#0B2239]"
            >
              <Download className="h-3.5 w-3.5" />
              Install
            </button>
            <button
              type="button"
              aria-label="Dismiss install prompt"
              onClick={() => setDismissedInstall(true)}
              className="p-1 text-white/70 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Mobile Material 3 Extended FAB — only appears after scrolling past hero */}
      <AnimatePresence>
        {showMobileFab && (!installPrompt || dismissedInstall) ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="fixed bottom-[78px] right-4 z-30 flex md:hidden items-center gap-2"
          >
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F6D72] text-white shadow-lg border border-white/20 active:scale-95 transition"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => openBookingSheet()}
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#0B2239] px-4 text-xs font-semibold text-white shadow-lg border border-[#C9973E]/40 active:scale-95 transition"
            >
              <CalendarCheck2 className="h-4 w-4 text-[#C9973E]" />
              Book Direct
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Desktop Bottom-Right Quick Dock — reveals cleanly on scroll */}
      <AnimatePresence>
        {showMobileFab ? (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-2.5"
          >
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F6D72] px-4 py-2.5 text-xs font-semibold text-white shadow-lg hover:bg-[#0B2239] transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Reception
            </a>
            <div className="flex items-center gap-2">
              <a
                href={HOTEL.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E7E1D6] px-4 py-2.5 text-xs font-semibold text-[#0B2239] shadow-md hover:border-[#0F6D72] transition"
              >
                <Phone className="h-3.5 w-3.5 text-[#0F6D72]" />
                {HOTEL.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => openBookingSheet()}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#0B2239] px-4 py-2.5 text-xs font-semibold text-white shadow-lg hover:bg-[#13314f] cursor-pointer transition"
              >
                <CalendarCheck2 className="h-4 w-4 text-[#C9973E]" />
                Quick Book
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
