"use client";

import { type ReactNode } from "react";
import { motion } from "motion/react";

/**
 * A pill-shaped technology/skill badge with a springy scale-up on hover.
 */
export function TechBadge({ children }: { children: ReactNode }) {
  return (
    <motion.li
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted transition-colors duration-300 hover:bg-accent hover:text-accent-foreground"
    >
      {children}
    </motion.li>
  );
}
