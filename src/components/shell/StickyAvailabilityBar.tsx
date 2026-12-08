"use client";

import React from "react";
import { motion } from "motion/react";
import { QuickAvailabilityBar } from "@/components/sections/QuickAvailabilityBar";

export function StickyAvailabilityBar() {
  return (
    <div className="fixed inset-x-0 bottom-3.5 z-40 hidden lg:block px-6 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto mx-auto max-w-6xl"
      >
        <QuickAvailabilityBar variant="sticky" />
      </motion.div>
    </div>
  );
}
