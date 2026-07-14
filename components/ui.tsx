"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { spring, reducedFade } from "@/lib/motion";

/**
 * Primary/secondary/ghost button. Primary is `primary-strong` (deepest
 * forest) filled with `on-primary` white text, near-pill — Aura Connect's
 * CTA treatment. Kept distinct from `--ink` (body-text on-surface color):
 * a CTA fill and reading text are different colors in this system, not one
 * conflated "ink". No gradient, no gloss: press feedback is a plain
 * scale(0.97), same as every other pressable in the app.
 */
export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
} & Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd"
>) {
  const reduce = useReducedMotion();

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-semibold select-none disabled:opacity-40 disabled:pointer-events-none";
  const variants: Record<string, string> = {
    primary: "bg-[color:var(--primary-strong)] text-[color:var(--on-primary)]",
    secondary: "pane-1 text-ink",
    ghost: "text-ink-soft hover:text-ink",
  };

  return (
    <motion.button
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={reduce ? reducedFade : spring.tap}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/** Small pill for cluster activities / tags. */
export function Chip({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`pane-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-ink-soft ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Card container. Defaults to a "lit pane" (no backdrop-filter) so lists of
 * cards don't stack dozens of backdrop-filters (which break compositing). Pass
 * `glass` for a genuine refractive panel — reserve it for hero/elevated singles.
 */
export function Card({
  children,
  className = "",
  elevation = 1,
  glass = false,
  ...props
}: {
  children: React.ReactNode;
  elevation?: 1 | 2 | 3;
  glass?: boolean;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`${glass ? "glass" : "pane"}-${elevation} rounded-card ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export { motion };
