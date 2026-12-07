"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";
import {
  ensureGsapRegistered,
  gsap,
  MOTION_EASE,
  MOTION_MEDIA,
  MOTION_TIMING,
  prefersReducedMotion,
} from "@/lib/motion/gsapConfig";

/* -------------------------------------------------------------------------- */
/* 1. GSAP Scroll Reveal (Up, Down, Left, Right, Scale, Blur)                 */
/* -------------------------------------------------------------------------- */

interface RevealProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "scale" | "blur";
  delay?: number;
  distance?: number;
  className?: string;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  distance = 32,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !ensureGsapRegistered() || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: MOTION_MEDIA.desktop,
        tablet: MOTION_MEDIA.tablet,
        mobile: MOTION_MEDIA.mobile,
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.mobile);
        const dist = isMobile ? Math.round(distance * 0.5) : distance;

        const fromVars: gsap.TweenVars = {
          opacity: 0,
          duration: isMobile ? 0.56 : MOTION_TIMING.reveal,
          delay,
          ease: MOTION_EASE.luxury,
          clearProps: "transform,opacity,filter",
        };

        if (direction === "up") fromVars.y = dist;
        if (direction === "down") fromVars.y = -dist;
        if (direction === "left") fromVars.x = isMobile ? -14 : -dist;
        if (direction === "right") fromVars.x = isMobile ? 14 : dist;
        if (direction === "scale") fromVars.scale = 0.94;
        if (direction === "blur") {
          fromVars.y = isMobile ? 16 : 22;
          if (!isMobile) fromVars.filter = "blur(8px)";
        }

        gsap.from(el, {
          ...fromVars,
          scrollTrigger: {
            trigger: el,
            start: "top 91%",
            toggleActions: "play none none reset",
          },
        });
      }
    );

    return () => mm.revert();
  }, [direction, delay, distance]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Horizontal Card Deck (Left / Right / Alternate / Converge)              */
/* -------------------------------------------------------------------------- */

interface HorizontalCardDeckProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "alternate" | "converge";
  stagger?: number;
  className?: string;
}

export function HorizontalCardDeck({
  children,
  direction = "alternate",
  stagger = MOTION_TIMING.stagger,
  className = "",
}: HorizontalCardDeckProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !ensureGsapRegistered() || prefersReducedMotion()) return;

    const cards = Array.from(container.children) as HTMLElement[];
    if (cards.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: MOTION_MEDIA.desktop,
        tablet: MOTION_MEDIA.tablet,
        mobile: MOTION_MEDIA.mobile,
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.desktop);
        const isTablet = Boolean(context.conditions?.tablet);
        const offsetX = isDesktop ? 56 : isTablet ? 32 : 16;

        const getInitialX = (index: number, total: number) => {
          if (direction === "left") return -offsetX;
          if (direction === "right") return offsetX;
          if (direction === "converge") {
            return index < Math.ceil(total / 2) ? -offsetX : offsetX;
          }
          return index % 2 === 0 ? -offsetX : offsetX;
        };

        gsap.from(cards, {
          x: (i) => getInitialX(i, cards.length),
          y: isDesktop || isTablet ? 14 : 20,
          scale: isDesktop || isTablet ? 0.94 : 0.97,
          opacity: 0,
          duration: isDesktop ? MOTION_TIMING.card : 0.58,
          stagger,
          ease: MOTION_EASE.luxury,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start: "top 89%",
            toggleActions: "play none none reset",
          },
        });
      }
    );

    return () => mm.revert();
  }, [direction, stagger]);

  return (
    <div ref={containerRef} className={`overflow-x-clip ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Center-Based Scrubbed Section Animation                                 */
/* -------------------------------------------------------------------------- */

export function CenterFocusBand({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !ensureGsapRegistered() || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        wide: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: MOTION_MEDIA.mobile,
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.mobile);
        gsap.fromTo(
          el,
          {
            y: isMobile ? 16 : 28,
            scale: isMobile ? 0.985 : 0.965,
            opacity: 0.88,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "center 56%",
              scrub: 0.7,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Parallax Frame (Controlled Depth Movement on Desktop & Tablet)          */
/* -------------------------------------------------------------------------- */

export function ParallaxFrame({
  children,
  speed = 8,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || !ensureGsapRegistered() || prefersReducedMotion())
      return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: MOTION_MEDIA.desktop,
        tablet: MOTION_MEDIA.tablet,
      },
      (context) => {
        const yRange = context.conditions?.tablet ? speed * 0.55 : speed;
        gsap.fromTo(
          inner,
          { yPercent: -yRange, scale: 1.07 },
          {
            yPercent: yRange,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: outer,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, [speed]);

  return (
    <div ref={outerRef} className={`relative overflow-hidden ${className}`}>
      <div ref={innerRef} className="relative h-full w-full">
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Clip-Path Architectural Image Reveal                                    */
/* -------------------------------------------------------------------------- */

export function ClipRevealImage({
  children,
  wipe = "bottom",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  wipe?: "bottom" | "left" | "right" | "iris";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !ensureGsapRegistered() || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_MEDIA.motionOk, () => {
      const startClip =
        wipe === "left"
          ? "inset(0% 100% 0% 0%)"
          : wipe === "right"
            ? "inset(0% 0% 0% 100%)"
            : wipe === "iris"
              ? "inset(10% 10% 10% 10%)"
              : "inset(16% 0% 0% 0%)";

      const img = el.querySelector("img");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none reset",
        },
        delay,
      });

      tl.fromTo(
        el,
        { clipPath: startClip, opacity: 0.85 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.9,
          ease: MOTION_EASE.cinematic,
          clearProps: "clipPath,opacity",
        },
        0
      );

      if (img) {
        tl.fromTo(
          img,
          { scale: 1.09 },
          {
            scale: 1,
            duration: 1.15,
            ease: MOTION_EASE.luxury,
            clearProps: "transform",
          },
          0
        );
      }
    });

    return () => mm.revert();
  }, [wipe, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Masked Word-by-Word Typography Reveal                                   */
/* -------------------------------------------------------------------------- */

export interface HeadlineSegment {
  text: string;
  className?: string;
}

export function EditorialHeadline({
  segments,
  immediate = false,
  delay = 0,
  className = "",
}: {
  segments: HeadlineSegment[];
  immediate?: boolean;
  delay?: number;
  className?: string;
}) {
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !ensureGsapRegistered() || prefersReducedMotion()) return;

    const words = root.querySelectorAll<HTMLElement>("[data-word]");
    if (words.length === 0) return;

    const ctx = gsap.context(() => {
      const animVars: gsap.TweenVars = {
        yPercent: 108,
        opacity: 0,
        duration: MOTION_TIMING.text,
        delay,
        stagger: MOTION_TIMING.staggerTight,
        ease: MOTION_EASE.luxury,
        clearProps: "transform,opacity",
      };

      if (immediate) {
        gsap.from(words, animVars);
      } else {
        gsap.from(words, {
          ...animVars,
          scrollTrigger: {
            trigger: root,
            start: "top 92%",
            toggleActions: "play none none reset",
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [immediate, delay]);

  return (
    <span ref={rootRef} className={className}>
      {segments.map((seg, sIdx) => {
        const tokens = seg.text.split(/(\s+)/);
        return (
          <span key={`${sIdx}-${seg.text}`} className={seg.className}>
            {tokens.map((token, tIdx) => {
              if (/^\s+$/.test(token)) {
                return token;
              }
              return (
                <span
                  key={`${sIdx}-${tIdx}`}
                  className="inline-block overflow-hidden align-bottom pb-[0.04em] -mb-[0.04em]"
                >
                  <span data-word className="inline-block">
                    {token}
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Stagger Container & Item (Backward Compatible + Refined Curves)         */
/* -------------------------------------------------------------------------- */

export function StaggerContainer({
  children,
  className = "",
  stagger = 0.075,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !ensureGsapRegistered() || prefersReducedMotion()) return;

    const items = Array.from(el.children) as HTMLElement[];
    if (items.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(items, {
        y: 22,
        opacity: 0,
        scale: 0.97,
        duration: 0.65,
        stagger,
        ease: MOTION_EASE.luxury,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none reset",
        },
      });
    }, el);

    return () => ctx.revert();
  }, [stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

/* -------------------------------------------------------------------------- */
/* 8. Interactive Card with Lift + Subtle Desktop 3D Perspective Tilt         */
/* -------------------------------------------------------------------------- */

export function InteractiveCard({
  children,
  className = "",
  enableTilt = true,
}: {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!enableTilt || prefersReducedMotion()) return;
    if (!window.matchMedia(MOTION_MEDIA.hoverCapable).matches) return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    node.style.transform = `perspective(900px) translateY(-4px) rotateX(${(-py * 3.4).toFixed(2)}deg) rotateY(${(px * 3.8).toFixed(2)}deg)`;
  }

  function handleMouseLeave() {
    const node = cardRef.current;
    if (!node) return;
    node.style.transform = "";
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 310, damping: 24 }}
      className={`transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Subtle Magnetic Button Wrapper (Desktop Pointer Only)                   */
/* -------------------------------------------------------------------------- */

export function MagneticWrap({
  children,
  strength = 6,
  className = "inline-block",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia(MOTION_MEDIA.hoverCapable).matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * strength;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * strength;
    gsap.to(el, {
      x: dx,
      y: dy,
      duration: 0.32,
      ease: "power2.out",
    });
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)",
      clearProps: "transform",
    });
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Animated Rating Bar Fill                                               */
/* -------------------------------------------------------------------------- */

export function AnimatedProgressBar({
  percent,
  className = "",
}: {
  percent: number;
  className?: string;
}) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el || !ensureGsapRegistered() || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.05,
          ease: MOTION_EASE.luxury,
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            toggleActions: "play none none reset",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [percent]);

  return (
    <div
      ref={barRef}
      className={`origin-left ${className}`}
      style={{ width: `${percent}%` }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 11. Animated Counter                                                       */
/* -------------------------------------------------------------------------- */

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
    if (!inView || prefersReducedMotion()) return;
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

/* -------------------------------------------------------------------------- */
/* 12. Coastal Wave Section Divider                                           */
/* -------------------------------------------------------------------------- */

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
