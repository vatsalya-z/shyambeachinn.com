"use client";

import React from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#0F6D72] via-[#C9973E] to-[#E9C46A] pointer-events-none"
      />
      {children}
    </MotionConfig>
  );
}
