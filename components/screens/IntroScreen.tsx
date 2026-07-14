"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import { reducedFade } from "@/lib/motion";

const HOLD_MS = 2300;
const HOLD_MS_REDUCED = 900;
const EXIT_MS = 320;

/**
 * Intro — the very first thing anyone sees, before Splash's golden-hour
 * "5:00" moment. Deliberately a cold open: stark ink-on-paper, no sun wash
 * (see OnboardingFlow's AmbientAtmosphere, confined to "splash"), so the
 * warmth that follows actually reads as a change in light. The clock mark
 * draws itself to 5:00 — the exact time Splash's clock flips to — so the
 * two screens read as one continuous idea, not two unrelated flourishes.
 * Auto-advances; tapping anywhere skips immediately, same as any splash.
 */
export default function IntroScreen() {
  const { next } = useOnboarding();
  const reduce = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  const leavingRef = useRef(false);

  function leave() {
    if (leavingRef.current) return;
    leavingRef.current = true;
    if (reduce) {
      next();
      return;
    }
    setLeaving(true);
    setTimeout(next, EXIT_MS);
  }

  useEffect(() => {
    const t = setTimeout(leave, reduce ? HOLD_MS_REDUCED : HOLD_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <button
      onClick={leave}
      aria-label="Continue"
      className="app-frame w-full items-center justify-center px-6 text-center"
    >
      <div
        className={`flex flex-1 flex-col items-center justify-center gap-6 ${
          leaving ? "animate-dissolve-out" : ""
        }`}
      >
        <ClockMark reduce={!!reduce} />

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(3px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={
            reduce ? reducedFade : { duration: 0.55, delay: 0.55, ease: [0.23, 1, 0.32, 1] }
          }
        >
          <h1 className="display text-[26px] font-semibold leading-none tracking-tight text-ink">
            Clocked Out
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={
            reduce ? reducedFade : { duration: 0.5, delay: 0.95, ease: "easeOut" }
          }
          className="eyebrow"
        >
          Beyond the 9-to-5
        </motion.p>
      </div>
    </button>
  );
}

// ---------------------------------------------------------------------------

function ClockMark({ reduce }: { reduce: boolean }) {
  const size = 72;
  const r = size / 2 - 3;
  const c = size / 2;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0">
        <motion.circle
          cx={c}
          cy={c}
          r={r}
          fill="none"
          stroke="var(--ink)"
          strokeWidth={2.5}
          strokeLinecap="round"
          pathLength={1}
          style={{ rotate: -90, transformOrigin: "50% 50%" }}
          initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={reduce ? reducedFade : { duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        />
        {/* Hour hand — sweeps to 5 o'clock (150deg). */}
        <motion.line
          x1={c}
          y1={c}
          x2={c}
          y2={c - r * 0.52}
          stroke="var(--ink)"
          strokeWidth={2.5}
          strokeLinecap="round"
          style={{ transformOrigin: `${c}px ${c}px` }}
          initial={{ rotate: 0 }}
          animate={{ rotate: 150 }}
          transition={
            reduce ? reducedFade : { duration: 0.7, delay: 0.25, ease: [0.77, 0, 0.175, 1] }
          }
        />
        {/* Minute hand — settles at 12. */}
        <motion.line
          x1={c}
          y1={c}
          x2={c}
          y2={c - r * 0.74}
          stroke="var(--ink)"
          strokeWidth={2.5}
          strokeLinecap="round"
          style={{ transformOrigin: `${c}px ${c}px` }}
          initial={{ rotate: -30 }}
          animate={{ rotate: 0 }}
          transition={
            reduce ? reducedFade : { duration: 0.7, delay: 0.25, ease: [0.77, 0, 0.175, 1] }
          }
        />
        <circle cx={c} cy={c} r={2.5} fill="var(--ink)" />
      </svg>
    </div>
  );
}
