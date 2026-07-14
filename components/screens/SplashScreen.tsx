"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import { SPLASH_ICON_PAIRS } from "@/lib/data/content";
import { spring, reducedFade } from "@/lib/motion";
import { Button } from "@/components/ui";
import { Icon } from "@/components/Icon";

/**
 * Splash — the signature moment. Three phases (~0 / 1.3s / 2.6s):
 *  0: clock 4:59, work-mode line icons
 *  1: clock FLIPS to 5:00; the sun breaks — background warms and blooms
 *     toward golden hour; each work icon morphs into its life-mode pair
 *     individually, with stagger
 *  2: headline + subcopy + CTA settle in
 * This is golden hour made literal: the clock-out IS the sunset.
 */
const EXIT_MS = 320;

export default function SplashScreen() {
  const { next } = useOnboarding();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const clockedOut = phase >= 1;

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1300);
    const t2 = setTimeout(() => setPhase(2), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  function leave() {
    if (reduce) {
      next();
      return;
    }
    setLeaving(true);
    setTimeout(next, EXIT_MS);
  }

  return (
    <div
      className={`app-frame items-center justify-center px-6 text-center ${
        leaving ? "animate-dissolve-out" : ""
      }`}
    >
      {/* The sun breaking through — blooms and warms as the clock strikes 5. */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed right-[-25%] top-[-20%] h-[80vh] w-[80vh] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 55% 45%, rgba(255,201,138,0.95), rgba(255,122,51,0.4) 40%, rgba(255,122,51,0) 72%)",
        }}
        initial={false}
        animate={{
          opacity: clockedOut ? 0.95 : 0.4,
          scale: clockedOut ? 1.15 : 0.85,
          x: clockedOut ? "0%" : "8%",
          y: clockedOut ? "0%" : "6%",
        }}
        transition={reduce ? reducedFade : { ...spring.ambient, duration: 1.1 }}
      />

      <div className="relative flex flex-1 flex-col items-center justify-center">
        {/* Flat, direct on paper — no glass panel, matching the stark
            Eight-Sleep-style discipline. The sun bloom above is the one
            flourish this screen spends. */}
        <div className="relative mb-9 flex flex-col items-center gap-7 px-9 py-9">
          {/* Clock — flip on the strike of 5. */}
          <div className="relative">
            <motion.div
              aria-hidden
              className="absolute inset-0 -z-10 rounded-full blur-2xl"
              style={{ background: "radial-gradient(circle, rgba(255,160,90,0.6), transparent 70%)" }}
              initial={false}
              animate={{ opacity: clockedOut ? 1 : 0.3, scale: clockedOut ? 1.3 : 0.8 }}
              transition={{ duration: 0.9 }}
            />
            <div
              className="tnum text-[64px] font-semibold leading-none text-ink"
              style={{ perspective: 600 }}
              aria-live="polite"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={clockedOut ? "500" : "459"}
                  className="inline-block"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, rotateX: 90, y: -10 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, rotateX: -90, y: 10 }}
                  transition={reduce ? reducedFade : spring.screen}
                >
                  {clockedOut ? "5:00" : "4:59"}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Icon row — each morphs work → life individually, staggered. */}
          <div className="flex items-center gap-3.5 text-ink">
            {SPLASH_ICON_PAIRS.map((pair, i) => (
              <div key={i} className="relative h-9 w-9">
                <motion.span
                  className="absolute inset-0 flex items-center justify-center"
                  initial={false}
                  animate={{
                    opacity: clockedOut ? 0 : 1,
                    scale: clockedOut ? 0.5 : 1,
                    rotate: clockedOut ? -35 : 0,
                  }}
                  transition={
                    reduce ? reducedFade : { ...spring.tap, delay: i * 0.09 }
                  }
                >
                  <Icon name={pair.work} size={26} />
                </motion.span>
                <motion.span
                  className="absolute inset-0 flex items-center justify-center"
                  initial={false}
                  animate={{
                    opacity: clockedOut ? 1 : 0,
                    scale: clockedOut ? 1 : 0.5,
                    rotate: clockedOut ? 0 : 35,
                  }}
                  transition={
                    reduce ? reducedFade : { ...spring.tap, delay: i * 0.09 }
                  }
                >
                  <Icon name={pair.life} size={26} />
                </motion.span>
              </div>
            ))}
          </div>
        </div>

        {/* Phase 2 payoff */}
        <AnimatePresence>
          {phase === 2 && (
            <motion.div
              className="max-w-xs"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.09 } } }}
            >
              <Line reduce={reduce}>
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                  5:00 PM
                </div>
              </Line>
              <Line reduce={reduce}>
                <h1 className="text-[30px] font-medium leading-[1.1] text-ink">
                  Connect Beyond
                  <br />
                  the Cubicle
                </h1>
              </Line>
              <Line reduce={reduce}>
                <p className="mt-3 text-sm text-ink-soft">
                  Discover the colleagues you'd actually hang out with — matched
                  by what you love, not your job title.
                </p>
              </Line>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full pb-10">
        <AnimatePresence>
          {phase === 2 && (
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? reducedFade : { ...spring.screen, delay: 0.3 }}
            >
              <Button className="w-full" onClick={leave}>
                Clock Out
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Line({
  children,
  reduce,
}: {
  children: React.ReactNode;
  reduce: boolean | null;
}) {
  return (
    <motion.div
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: spring.screen },
      }}
    >
      {children}
    </motion.div>
  );
}
