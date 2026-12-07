"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window === "undefined") return false;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
    registered = true;
  }
  return true;
}

export const MOTION_EASE = {
  luxury: "power3.out",
  cinematic: "expo.out",
  smooth: "power2.inOut",
  gentle: "sine.inOut",
} as const;

export const MOTION_TIMING = {
  reveal: 0.78,
  card: 0.76,
  text: 0.68,
  stagger: 0.085,
  staggerTight: 0.045,
} as const;

export const MOTION_MEDIA = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  tablet:
    "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  hoverCapable: "(hover: hover) and (pointer: fine)",
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };
