"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export type BeanVariant =
  | "roasted-right"
  | "green-left"
  | "roasted-left"
  | "green-right"
  | "mixed";

interface BeanConfig {
  src: string;
  positionClass: string;
  yRange: [number, number];
  rotateRange: [number, number];
  opacityClass: string;
}

const VARIANT_CONFIGS: Record<BeanVariant, BeanConfig[]> = {
  "roasted-right": [
    {
      src: "/images/roasted-beans.webp",
      positionClass: "top-6 -right-12 w-48 lg:right-[-28px] lg:w-64",
      yRange: [-45, 55],
      rotateRange: [-12, 16],
      opacityClass: "opacity-35 lg:opacity-50",
    },
  ],
  "green-left": [
    {
      src: "/images/green-beans.webp",
      positionClass: "top-10 -left-14 w-48 lg:left-[-28px] lg:w-60",
      yRange: [50, -50],
      rotateRange: [14, -14],
      opacityClass: "opacity-35 lg:opacity-50",
    },
  ],
  "roasted-left": [
    {
      src: "/images/roasted-beans.webp",
      positionClass: "bottom-8 -left-12 w-44 lg:left-[-24px] lg:w-60",
      yRange: [40, -55],
      rotateRange: [-18, 12],
      opacityClass: "opacity-30 lg:opacity-45",
    },
  ],
  "green-right": [
    {
      src: "/images/green-beans.webp",
      positionClass: "top-12 -right-12 w-48 lg:right-[-26px] lg:w-60",
      yRange: [-35, 55],
      rotateRange: [18, -10],
      opacityClass: "opacity-35 lg:opacity-50",
    },
  ],
  mixed: [
    {
      src: "/images/green-beans.webp",
      positionClass: "top-8 -left-14 w-44 lg:left-[-28px] lg:w-56",
      yRange: [40, -45],
      rotateRange: [-10, 18],
      opacityClass: "opacity-30 lg:opacity-45",
    },
    {
      src: "/images/roasted-beans.webp",
      positionClass: "bottom-10 -right-14 w-48 lg:right-[-28px] lg:w-60",
      yRange: [-40, 50],
      rotateRange: [12, -16],
      opacityClass: "opacity-30 lg:opacity-45",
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
  const y = useTransform(scrollYProgress, [0, 1], config.yRange);
  const rotate = useTransform(scrollYProgress, [0, 1], config.rotateRange);

  return (
    <motion.img
      src={config.src}
      alt=""
      loading="lazy"
      decoding="async"
      style={prefersReduced ? undefined : { y, rotate }}
      className={`pointer-events-none absolute select-none will-change-transform ${config.positionClass} ${config.opacityClass}`}
    />
  );
}

/**
 * Per-section transparent WebP coffee bean parallax layer.
 * Mount directly inside a `relative overflow-hidden` light section and keep
 * foreground content inside `relative z-10` so beans never cover text or cards.
 */
export function SectionBeans({ variant }: { variant: BeanVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const configs = VARIANT_CONFIGS[variant];

  return (
    <div
      ref={ref}
      className="no-print pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block"
      aria-hidden="true"
    >
      {configs.map((config, idx) => (
        <ParallaxBean key={`${variant}-${idx}`} config={config} targetRef={ref} />
      ))}
    </div>
  );
}
