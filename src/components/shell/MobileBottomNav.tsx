"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { BedDouble, Home, Images, Info, PhoneCall } from "lucide-react";

const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/rooms", label: "Rooms", icon: BedDouble },
  { href: "/gallery", label: "Gallery", icon: Images },
  { href: "/about", label: "About", icon: Info },
  { href: "/contact", label: "Contact", icon: PhoneCall },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile app navigation"
      className="fixed inset-x-0 bottom-0 z-40 w-full max-w-full overflow-hidden md:hidden border-t border-[#E7E1D6] bg-[#FAF8F4]/95 backdrop-blur-lg pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(11,34,57,0.06)]"
    >
      <div className="grid grid-cols-5 h-[66px] px-1">
        {TABS.map((tab) => {
          const active = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className="group flex flex-col items-center justify-center gap-1 py-1 active:scale-95 transition-transform"
            >
              <span className="relative flex h-8 w-14 items-center justify-center rounded-full">
                {active ? (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#0F6D72]/16"
                  />
                ) : null}
                <Icon
                  className={`relative h-5 w-5 transition-colors ${
                    active
                      ? "text-[#0F6D72]"
                      : "text-[#526273] group-hover:text-[#0B2239]"
                  }`}
                  strokeWidth={active ? 2.3 : 1.9}
                />
              </span>
              <span
                className={`text-[11px] leading-none tracking-tight ${
                  active
                    ? "font-semibold text-[#0B2239]"
                    : "font-medium text-[#526273]"
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
