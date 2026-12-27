"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const ORGANIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Slim biophilic reading-progress bar attached beneath the sticky navbar.
 */
export function ScrollProgressBar() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="no-print pointer-events-none absolute right-0 bottom-0 left-0 h-[2.5px] origin-left bg-gradient-to-r from-[#1B3B2B] via-[#25D366] to-[#C8B69E]"
    />
  );
}

/**
 * Zero-blank-gap scroll reveal: starts softly visible (opacity 0.2, slight 14px offset)
 * and triggers immediately as it enters the viewport (amount: 0.02) so fast scrolling
 * or anchor jumps never leave invisible holes.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 14,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.18, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.44, delay, ease: ORGANIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked vertical parallax inside a clipped organic frame.
 * Gently moves inner imagery along Y while maintaining slight overscale so
 * edges never reveal gaps during scroll.
 */
export function ParallaxFrame({
  children,
  className = "",
  speed = 24,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const y = useTransform(smooth, [0, 1], [-speed, speed]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={reduced ? undefined : { y, scale: 1.09 }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Crisp dark-surface biophilic parallax aura with organic contour rings.
 * Replaces studio-shadowed raster beans on dark forest backgrounds so there
 * are never pale halos while preserving rich highland depth and motion.
 */
export function BotanicalAura({
  variant = "forest",
}: {
  variant?: "forest" | "hero";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const slowY = useTransform(smooth, [0, 1], [-32, 32]);
  const fastY = useTransform(smooth, [0, 1], [36, -36]);
  const rotate = useTransform(smooth, [0, 1], [-8, 10]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="no-print pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Top-right soft emerald highland glow */}
      <motion.div
        style={reduced ? undefined : { y: slowY }}
        className={`animate-mist absolute -top-24 -right-24 h-80 w-80 rounded-full blur-3xl will-change-transform ${
          variant === "hero" ? "bg-[#25D366]/14" : "bg-[#25D366]/12"
        }`}
      />
      {/* Bottom-left warm sand ambient glow */}
      <motion.div
        style={reduced ? undefined : { y: fastY }}
        className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#C8B69E]/12 blur-3xl will-change-transform"
      />
      {/* Crisp topographic SVG contour rings in parallax */}
      <motion.svg
        style={reduced ? undefined : { y: slowY, rotate }}
        viewBox="0 0 600 600"
        fill="none"
        className="absolute -top-20 -right-24 hidden h-[520px] w-[520px] opacity-[0.11] will-change-transform md:block"
      >
        <path
          d="M300 48C422 52 544 134 552 276C560 418 446 538 308 548C170 558 58 454 52 316C46 178 178 44 300 48Z"
          stroke="#C8B69E"
          strokeWidth="1.25"
        />
        <path
          d="M302 108C398 112 492 174 498 282C504 390 414 484 308 490C202 496 114 416 108 310C102 204 206 104 302 108Z"
          stroke="#25D366"
          strokeWidth="1.1"
          strokeDasharray="6 8"
        />
        <path
          d="M304 174C372 178 436 220 440 292C444 364 382 426 308 430C234 434 174 378 170 306C166 234 236 170 304 174Z"
          stroke="#F8F6F0"
          strokeWidth="0.9"
        />
      </motion.svg>
      <motion.svg
        style={reduced ? undefined : { y: fastY }}
        viewBox="0 0 420 420"
        fill="none"
        className="absolute -bottom-24 -left-24 hidden h-[380px] w-[380px] opacity-[0.09] will-change-transform md:block"
      >
        <circle cx="210" cy="210" r="185" stroke="#C8B69E" strokeWidth="1.1" />
        <circle
          cx="210"
          cy="210"
          r="138"
          stroke="#25D366"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle cx="210" cy="210" r="92" stroke="#F8F6F0" strokeWidth="0.8" />
      </motion.svg>
    </div>
  );
}
