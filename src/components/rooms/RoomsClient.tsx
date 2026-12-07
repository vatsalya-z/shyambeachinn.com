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
      {/* Android Material 3 Animated Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors active:scale-95 cursor-pointer ${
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

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((room) => (
            <motion.div
              key={room.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <RoomCard room={room} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
