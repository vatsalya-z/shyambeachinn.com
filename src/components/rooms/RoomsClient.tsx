"use client";

import React from "react";
import { motion } from "motion/react";
import { ROOMS } from "@/data/hotel";
import { RoomCard } from "@/components/rooms/RoomCard";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function RoomsClient() {

  return (
    <section
      aria-labelledby="rooms-catalog-heading"
      className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-12 md:py-16"
    >
      <SectionHeader
        id="rooms-catalog-heading"
        eyebrow="Newly Constructed AC Accommodation"
        heading="Explore Our Room Categories"
        subtitle="Compare our Deluxe King, Executive Balcony, Side Sea-View, and 3/4-Bed Family Suites — tap any card to check availability directly."
      />

      {/* Compact Responsive Room Grid */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr items-stretch gap-2.5 sm:gap-4 md:gap-5 overflow-x-clip">
        {ROOMS.map((room, idx) => (
          <motion.div
            key={room.slug}
            initial={{
              opacity: 0,
              x: idx % 2 === 0 ? -20 : 20,
              y: 12,
              scale: 0.97,
            }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.36,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full flex min-w-0"
          >
            <RoomCard room={room} compact />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
