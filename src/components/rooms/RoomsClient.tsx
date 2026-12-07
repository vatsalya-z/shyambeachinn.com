"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ROOMS } from "@/data/hotel";
import { RoomCard } from "@/components/rooms/RoomCard";

const FILTERS = [
  { id: "all", label: "All Rooms (5)" },
  { id: "sea-view", label: "Sea View & Suites" },
  { id: "deluxe", label: "Deluxe & Value AC" },
  { id: "family", label: "Family & Group" },
] as const;

export function RoomsClient() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");

  const filtered =
    filter === "all" ? ROOMS : ROOMS.filter((r) => r.category === filter);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Mobile 2x2 Filter Grid + Desktop Pills */}
      <div className="grid grid-cols-2 gap-2 md:flex md:items-center md:gap-2 pb-4 mb-6">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`relative shrink-0 rounded-full px-3 md:px-4 py-2 text-xs sm:text-sm font-semibold text-center transition-colors active:scale-95 cursor-pointer ${
                active
                  ? "text-white"
                  : "bg-white border border-[#E7E1D6] text-[#526273] hover:border-[#0F6D72] hover:text-[#0B2239]"
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="rooms-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#0B2239] shadow-xs -z-10"
                />
              ) : null}
              {f.label}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 md:gap-6 overflow-x-clip"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((room, idx) => (
            <motion.div
              key={room.slug}
              layout
              initial={{
                opacity: 0,
                x: idx % 2 === 0 ? -24 : 24,
                y: 14,
                scale: 0.96,
              }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                filtered.length % 2 === 1 && idx === filtered.length - 1
                  ? "col-span-2 md:col-span-1"
                  : ""
              }
            >
              <RoomCard room={room} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
