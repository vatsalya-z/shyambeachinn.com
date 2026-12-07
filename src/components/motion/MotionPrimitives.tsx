"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";

interface RevealProps {
  children: React.ReactNode;
  direction?: "up" | "left" | "right" | "scale";
  delay?: number;
  className?: string;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: RevealProps) {
  const initial =
    direction === "left"
      ? { opacity: 0, x: -16 }
      : direction === "right"
        ? { opacity: 0, x: 16 }
        : direction === "scale"
          ? { opacity: 0, scale: 0.96 }
          : { opacity: 0, y: 20 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = "",
  stagger = 0.07,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function InteractiveCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(
    decimals > 0 ? target.toFixed(decimals) : target.toLocaleString("en-IN")
  );

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          setDisplay(Math.round(latest).toLocaleString("en-IN"));
        }
      },
    });
    return () => controls.stop();
  }, [inView, target, decimals]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function CoastalWaveDivider({ fill = "#FAF8F4" }: { fill?: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none pointer-events-none select-none"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block w-[108%] -ml-[4%] h-8 sm:h-12 md:h-14"
      >
        <path
          d="M0,36 C240,68 480,8 720,34 C960,60 1200,12 1440,36 L1440,72 L0,72 Z"
          fill={fill}
          fillOpacity="0.35"
          className="animate-wave-reverse"
        />
        <path
          d="M0,48 C280,14 540,68 820,42 C1080,18 1280,58 1440,38 L1440,72 L0,72 Z"
          fill={fill}
          className="animate-wave-slow"
        />
      </svg>
    </div>
  );
}
