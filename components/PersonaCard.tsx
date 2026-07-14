"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate as animateValue,
  motion,
  useAnimation,
  useReducedMotion,
} from "framer-motion";
import { Icon, type IconName } from "@/components/Icon";
import { spring, reducedFade, easeOut, breathe } from "@/lib/motion";
import { signalsAnalyzed } from "@/lib/data/personas";
import type { PersonaDef } from "@/lib/types";

interface PersonaCardProps {
  persona: PersonaDef;
  matchValue: number;
  /** Controlled from outside — the CTA lives below the card, not inside it,
   *  so the caller owns the exit trigger. */
  exiting: boolean;
  /** Fires once the card has finished easing out, so the caller can advance. */
  onExited: () => void;
  className?: string;
}

/**
 * The onboarding payoff moment — no longer a boxed card sitting on a
 * screen, but the full screen itself: content assembles piece by piece
 * (eyebrow → emblem → name → stats) directly against the persona-themed
 * ambient wash (see PersonaAtmosphere, rendered by the caller), the same way
 * Splash and Intro let their content breathe against a full-bleed
 * background instead of a bordered panel. The emblem's glow keeps
 * breathing and a whisper of sparkle drifts once everything has settled.
 * This wrapper persists across a `persona` prop change; only the inner
 * content cross-dissolves and re-plays a lighter, compressed cascade — so a
 * persona swap reads as a recap, not a fresh unveiling.
 */
export function PersonaCard({
  persona,
  matchValue,
  exiting,
  onExited,
  className = "",
}: PersonaCardProps) {
  const reduce = useReducedMotion();
  const hasRevealedOnce = useRef(false);
  const revealedBefore = hasRevealedOnce.current;

  useEffect(() => {
    hasRevealedOnce.current = true;
  }, [persona.id]);

  // First reveal plays the full ~1.2s cascade; a later persona swap plays a
  // compressed recap instead of restarting the whole unveiling from scratch.
  const timeScale = revealedBefore ? 0.5 : 1;
  const t = (seconds: number) => seconds * timeScale;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 10 }}
      animate={exiting ? "exit" : "show"}
      transition={reduce ? reducedFade : spring.screen}
      variants={{
        show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
        exit: {
          opacity: 0,
          y: -18,
          scale: 0.96,
          filter: "blur(3px)",
          transition: reduce ? reducedFade : { duration: 0.42, ease: easeOut },
        },
      }}
      onAnimationComplete={(definition) => {
        if (definition === "exit") onExited();
      }}
      className={`relative flex flex-1 flex-col items-center justify-center px-2 text-center ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={persona.id}
          initial={revealedBefore ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2, ease: easeOut } }}
        >
          <Reveal delay={t(0)} reduce={reduce}>
            <span className="pane-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
              <motion.span
                style={{ color: persona.glow }}
                animate={
                  reduce ? undefined : { scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }
                }
                transition={
                  reduce
                    ? undefined
                    : { duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: t(0.3) }
                }
              >
                <Icon name="sparkles" size={12} />
              </motion.span>
              {signalsAnalyzed(persona.id).toLocaleString()} signals analyzed
            </span>
          </Reveal>

          <Reveal delay={t(0.09)} reduce={reduce} className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
              {persona.sectionLabel}
            </p>
            <p className="mt-1 text-sm text-ink-soft">{persona.subline}</p>
          </Reveal>

          <Emblem
            persona={persona}
            reduce={reduce}
            delay={t(0.16)}
            badgeDelay={t(0.34)}
            shimmerDelay={t(0.55)}
          />

          <Reveal delay={t(0.42)} reduce={reduce}>
            <h1 className="mt-4 font-display text-[28px] font-bold leading-tight text-[color:var(--primary-strong)]">
              {persona.name}
            </h1>
            <motion.span
              aria-hidden
              className="mx-auto mt-1.5 block h-[3px] rounded-full"
              style={{ background: persona.glow }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 40 }}
              transition={reduce ? reducedFade : { ...spring.screen, delay: t(0.46) }}
            />
          </Reveal>

          <Reveal delay={t(0.54)} reduce={reduce}>
            <p className="mx-auto mt-2.5 max-w-[26rem] text-sm leading-relaxed text-ink-soft">
              {persona.description.map((part, i) =>
                part.emphasis ? (
                  <span
                    key={i}
                    className="font-semibold text-ink underline decoration-2 underline-offset-2"
                    style={{ textDecorationColor: persona.glow }}
                  >
                    {part.text}
                  </span>
                ) : (
                  <span key={i}>{part.text}</span>
                )
              )}
            </p>
          </Reveal>

          <Reveal delay={t(0.64)} reduce={reduce}>
            <p className="mt-3 text-sm italic text-ink-soft">
              &ldquo;{persona.quote}&rdquo;
            </p>
          </Reveal>

          <div className="mb-3 mt-5 flex items-stretch justify-center gap-3">
            <StatChip
              label={persona.matchLabel}
              icon="target"
              color={persona.glow}
              delay={t(0.73)}
              reduce={reduce}
              progress={matchValue}
            >
              <CountUp target={matchValue} delay={t(0.73)} reduce={reduce} suffix="% Synchrony" />
            </StatChip>
            <StatChip
              label={persona.vibeLabel}
              icon="sparkles"
              color={persona.glow}
              delay={t(0.79)}
              reduce={reduce}
            >
              {persona.vibe}
            </StatChip>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------

/** Fade-up entrance for a single beat in the cascade. Exported so callers
 *  (e.g. an external CTA below the card) can match its timing and feel. */
export function Reveal({
  children,
  delay,
  reduce,
  y = 14,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  reduce: boolean | null;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={reduce ? reducedFade : { ...spring.screen, delay }}
    >
      {children}
    </motion.div>
  );
}

/** A one-shot diagonal light band that sweeps across its parent once, then
 *  never again — the "this just unveiled" gloss. Parent must be
 *  `relative overflow-hidden`. Skipped entirely under reduced motion.
 *  Exported so the full screen (not just the emblem) can play one too. */
export function ShimmerSweep({
  delay,
  reduce,
  className = "",
}: {
  delay: number;
  reduce: boolean | null;
  className?: string;
}) {
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-20 ${className}`}
      style={{
        background:
          "linear-gradient(75deg, transparent 42%, rgba(255,255,255,0.55) 50%, transparent 58%)",
        mixBlendMode: "overlay",
      }}
      initial={{ x: "-120%", opacity: 0 }}
      animate={{ x: "120%", opacity: [0, 1, 0] }}
      transition={{ delay, duration: 0.9, ease: easeOut }}
    />
  );
}

/** MATCH / VIBE stat pill — fades and scales in on its own beat, with a
 *  small icon and (for MATCH) a fill bar that lands in sync with the
 *  count-up. */
function StatChip({
  label,
  icon,
  color,
  delay,
  reduce,
  progress,
  children,
}: {
  label: string;
  icon: IconName;
  color: string;
  delay: number;
  reduce: boolean | null;
  progress?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className="pane-1 flex-1 rounded-2xl px-4 py-3"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={reduce ? reducedFade : { ...spring.screen, delay }}
    >
      <div className="flex items-center justify-center gap-1">
        <span style={{ color }}>
          <Icon name={icon} size={11} />
        </span>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft">
          {label}
        </p>
      </div>
      <p className="tnum mt-0.5 text-[15px] font-bold text-ink">{children}</p>
      {progress !== undefined && (
        <div
          className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full"
          style={{ background: "var(--surface-2)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: color }}
            initial={{ width: reduce ? `${progress}%` : "0%" }}
            animate={{ width: `${progress}%` }}
            transition={reduce ? reducedFade : { duration: 0.8, delay, ease: easeOut }}
          />
        </div>
      )}
    </motion.div>
  );
}

/** Counts up from 0 to `target`, timed to land as its parent chip settles. */
function CountUp({
  target,
  delay,
  reduce,
  suffix = "",
}: {
  target: number;
  delay: number;
  reduce: boolean | null;
  suffix?: string;
}) {
  const [value, setValue] = useState(reduce ? target : 0);

  useEffect(() => {
    if (reduce) {
      setValue(target);
      return;
    }
    const controls = animateValue(0, target, {
      duration: 0.8,
      delay,
      ease: easeOut,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [target, delay, reduce]);

  return (
    <>
      {value}
      {suffix}
    </>
  );
}

/**
 * The hero beat: a black emblem circle overshoots into place, a soft warm
 * radial glow blooms behind it as it lands, and a verified-check badge pops
 * in a beat later. A shimmer crosses the medallion once it's fully
 * assembled. Once settled, the glow keeps a slow, whisper-quiet breathing
 * loop and a pair of tiny sparkles twinkle nearby — the only ambient motion
 * on the card, kept faint enough that it never competes with the CTA for
 * attention.
 */
function Emblem({
  persona,
  reduce,
  delay,
  badgeDelay,
  shimmerDelay,
}: {
  persona: PersonaDef;
  reduce: boolean | null;
  delay: number;
  badgeDelay: number;
  shimmerDelay: number;
}) {
  const glow = useAnimation();

  useEffect(() => {
    if (reduce) {
      glow.set({ opacity: 0.32, scale: 1 });
      return;
    }
    let cancelled = false;
    async function sequence() {
      await glow.start({
        opacity: 0.55,
        scale: 1.18,
        transition: { delay, duration: 0.6, ease: easeOut },
      });
      if (cancelled) return;
      glow.start({ opacity: 0.32, scale: 1.05, transition: breathe });
    }
    sequence();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [persona.id, reduce]);

  return (
    <div className="relative mx-auto mt-5 flex h-24 w-24 items-center justify-center">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[-14px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${persona.glow} 0%, ${persona.glow}99 45%, transparent 70%)`,
          filter: "blur(20px)",
        }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={glow}
      />

      <SparkleDrift reduce={reduce} baseDelay={shimmerDelay} color={persona.glow} />

      <motion.div
        className="relative flex h-24 w-24 items-center justify-center rounded-full text-[color:var(--on-primary)]"
        style={{
          background: "var(--primary-strong)",
          boxShadow: "0 12px 24px -10px rgba(20,18,14,0.35), var(--shadow-2)",
        }}
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduce ? reducedFade : { ...spring.hero, delay }}
      >
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full">
          <Icon name={persona.icon} size={40} strokeWidth={1.5} />
          <ShimmerSweep delay={shimmerDelay} reduce={reduce} />
        </div>

        <motion.span
          className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full text-[color:var(--on-primary)]"
          style={{ background: "var(--secondary)", boxShadow: "var(--shadow-1)" }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={reduce ? reducedFade : { ...spring.pop, delay: badgeDelay }}
        >
          <Icon name="check" size={14} strokeWidth={3} />
        </motion.span>
      </motion.div>
    </div>
  );
}

/** A couple of whisper-quiet sparkle twinkles drifting just outside the
 *  emblem — the ambient "shine" once everything has settled. */
function SparkleDrift({
  reduce,
  baseDelay,
  color,
}: {
  reduce: boolean | null;
  baseDelay: number;
  color: string;
}) {
  if (reduce) return null;
  const specs = [
    { top: "-10%", left: "92%", size: 9, delay: 0 },
    { top: "88%", left: "-8%", size: 7, delay: 0.7 },
  ];
  return (
    <>
      {specs.map((s, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute"
          style={{ top: s.top, left: s.left, color }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.75, 0], scale: [0.6, 1, 0.6] }}
          transition={{
            delay: baseDelay + 0.4 + s.delay,
            duration: 2.8,
            repeat: Infinity,
            repeatDelay: 1.6,
            ease: "easeInOut",
          }}
        >
          <Icon name="sparkles" size={s.size} strokeWidth={1.5} />
        </motion.span>
      ))}
    </>
  );
}
