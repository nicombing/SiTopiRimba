"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export type BeanVariant =
  | "roasted-right"
  | "green-right"
  | "roasted-bottom-right"
  | "green-bottom-right"
  | "outer-gutters";

interface BeanConfig {
  src: string;
  positionClass: string;
  yRange: [number, number];
  rotateRange: [number, number];
  scaleRange: [number, number];
  opacityClass: string;
}

/**
 * Gutter-safe placements:
 * Positioned strictly outside the centered max-w-6xl reading column (xl+ viewports)
 * or tucked along right-side open space opposite left-aligned headings so beans
 * NEVER overlap section titles, badges, or cards.
 */
const VARIANT_CONFIGS: Record<BeanVariant, BeanConfig[]> = {
  "roasted-right": [
    {
      src: "/images/roasted-beans.webp",
      positionClass: "top-6 -right-14 w-44 xl:-right-8 xl:w-52 2xl:right-2 2xl:w-56",
      yRange: [-34, 48],
      rotateRange: [-10, 14],
      scaleRange: [0.96, 1.04],
      opacityClass: "opacity-30 xl:opacity-45",
    },
  ],
  "green-right": [
    {
      src: "/images/green-beans.webp",
      positionClass: "top-8 -right-14 w-44 xl:-right-8 xl:w-52 2xl:right-2 2xl:w-56",
      yRange: [44, -40],
      rotateRange: [12, -14],
      scaleRange: [0.95, 1.04],
      opacityClass: "opacity-30 xl:opacity-45",
    },
  ],
  "roasted-bottom-right": [
    {
      src: "/images/roasted-beans.webp",
      positionClass: "bottom-8 -right-14 w-44 xl:-right-8 xl:w-52 2xl:right-2 2xl:w-56",
      yRange: [38, -46],
      rotateRange: [-16, 10],
      scaleRange: [0.96, 1.03],
      opacityClass: "opacity-28 xl:opacity-42",
    },
  ],
  "green-bottom-right": [
    {
      src: "/images/green-beans.webp",
      positionClass: "bottom-8 -right-16 w-44 xl:-right-10 xl:w-52 2xl:right-0 2xl:w-56",
      yRange: [-36, 44],
      rotateRange: [14, -12],
      scaleRange: [0.96, 1.03],
      opacityClass: "opacity-28 xl:opacity-42",
    },
  ],
  "outer-gutters": [
    {
      src: "/images/green-beans.webp",
      positionClass: "top-8 -right-14 w-44 xl:-right-8 xl:w-52 2xl:right-2 2xl:w-56",
      yRange: [-32, 44],
      rotateRange: [-10, 14],
      scaleRange: [0.95, 1.04],
      opacityClass: "opacity-28 xl:opacity-42",
    },
    {
      src: "/images/roasted-beans.webp",
      positionClass: "bottom-12 -left-24 hidden w-44 2xl:block 2xl:-left-8 2xl:w-52",
      yRange: [42, -38],
      rotateRange: [12, -16],
      scaleRange: [0.96, 1.04],
      opacityClass: "opacity-35",
    },
  ],
};

function ParallaxBean({
  config,
  targetRef,
}: {
  config: BeanConfig;
  targetRef: React.RefObject<HTMLDivElement | null>;
}) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });
  const y = useTransform(smooth, [0, 1], config.yRange);
  const rotate = useTransform(smooth, [0, 1], config.rotateRange);
  const scale = useTransform(smooth, [0, 1], config.scaleRange);

  return (
    <motion.img
      src={config.src}
      alt=""
      loading="lazy"
      decoding="async"
      style={prefersReduced ? undefined : { y, rotate, scale }}
      className={`pointer-events-none absolute select-none will-change-transform ${config.positionClass} ${config.opacityClass}`}
    />
  );
}

/**
 * Per-section transparent WebP coffee bean parallax layer for LIGHT sections only.
 * Mount directly inside a `relative overflow-hidden` light cream/stone section and
 * keep foreground content inside `relative z-10`.
 */
export function SectionBeans({ variant }: { variant: BeanVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const configs = VARIANT_CONFIGS[variant];

  return (
    <div
      ref={ref}
      className="no-print pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
      aria-hidden="true"
    >
      {configs.map((config, idx) => (
        <ParallaxBean key={`${variant}-${idx}`} config={config} targetRef={ref} />
      ))}
    </div>
  );
}
