import type { Transition } from "framer-motion";

/**
 * Named springs — the ONLY transitions used across the app. Coupling motion to
 * a small set of physical presets is what makes the whole thing feel like one
 * material (Lumy). Reach for these, never ad-hoc ease curves.
 */
export const spring = {
  /** Snappy — taps, presses, selection settles. Origin-aware press response. */
  tap: { type: "spring", stiffness: 520, damping: 32, mass: 0.7 },
  /** Physical — stacked-card promote/exit (Friday Night Test, Events deck).
   *  A touch more energy than `screen` so a drag-release throw feels alive. */
  card: { type: "spring", stiffness: 300, damping: 26, mass: 0.9 },
  /** Softer — screen and panel transitions. */
  screen: { type: "spring", stiffness: 240, damping: 28 },
  /** Slow — ambient/atmospheric drift, badge float, bar fills. */
  ambient: { type: "spring", stiffness: 60, damping: 20, mass: 1.1 },
  /** Bouncy hero beat — a single "unveiling" moment (persona emblem, big
   *  reveal payoffs). Reserve for the ONE most important element on screen;
   *  overusing this overshoot is what makes an interface feel twitchy. */
  hero: { type: "spring", stiffness: 260, damping: 15, mass: 1 },
  /** Tiny secondary "pop" — a badge or checkmark landing a beat after its
   *  parent settles. Slightly livelier than `tap`. */
  pop: { type: "spring", stiffness: 420, damping: 14, mass: 0.6 },
} satisfies Record<string, Transition>;

/** Reduced-motion replacement: a quick, flat fade with no spatial travel. */
export const reducedFade: Transition = { duration: 0.18, ease: "easeOut" };

/** The app's one "strong ease-out" curve (matches --ease-out in globals.css)
 *  for tween-based transitions that aren't springs — entrances, count-ups. */
export const easeOut: [number, number, number, number] = [0.23, 1, 0.32, 1];

/** Slow, whisper-quiet infinite mirror loop — ambient life after an entrance
 *  has settled (glow breathing). Never use this for anything load-bearing. */
export const breathe: Transition = {
  duration: 3.4,
  repeat: Infinity,
  repeatType: "mirror",
  ease: "easeInOut",
};

/** Stagger helper for sequenced reveals (icons, status lines, bars). */
export function staggerParent(stagger = 0.08, delay = 0): Transition {
  return { staggerChildren: stagger, delayChildren: delay };
}
