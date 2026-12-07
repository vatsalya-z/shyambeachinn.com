"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { IoCall, IoClose, IoDownload } from "react-icons/io5";
import { HOTEL, getWhatsAppUrl } from "@/data/hotel";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function FloatingCta() {
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissedInstall, setDismissedInstall] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  async function handleInstall() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  const installVisible = Boolean(installPrompt && !dismissedInstall);

  return (
    <>
      {/* Android Chrome PWA Install Banner when eligible */}
      {installVisible ? (
        <div className="fixed bottom-[82px] left-3 right-3 z-30 md:hidden flex items-center justify-between gap-2 rounded-2xl bg-[#0B2239] px-3.5 py-2.5 text-white shadow-xl border border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate">
              Install Shyam Beach Inn App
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
              <IoDownload className="h-3.5 w-3.5" />
              Install
            </button>
            <button
              type="button"
              aria-label="Dismiss install prompt"
              onClick={() => setDismissedInstall(true)}
              className="p-1 text-white/70 hover:text-white"
            >
              <IoClose className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Desktop-Only Floating Call & WhatsApp Widget */}
      <motion.aside
        aria-label="Quick Call and WhatsApp Widget"
        initial={{ opacity: 0, y: 18, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 26, delay: 0.25 }}
        className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3"
      >
        {/* Call Button */}
        <a
          href={HOTEL.phoneHref}
          aria-label={`Call ${HOTEL.phoneDisplay}`}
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
    </>
  );
}
