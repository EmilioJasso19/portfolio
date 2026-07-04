"use client";

import { type ReactNode } from "react";
import { motion } from "motion/react";

type RevealProps = {
  children: ReactNode;
  /** Stagger delay in ms. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
};

/**
 * Scroll reveal powered by motion's `whileInView`. Fades and slides content up
 * as it enters the viewport, once. Motion respects `prefers-reduced-motion`
 * automatically, so no manual failsafe is needed.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: delay / 1000 }}
    >
      {children}
    </MotionTag>
  );
}
