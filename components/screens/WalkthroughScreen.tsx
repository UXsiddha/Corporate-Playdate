"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import useMeasure from "react-use-measure";
import { useOnboarding } from "@/context/OnboardingContext";
import HomeScreen from "@/components/home/HomeScreen";
import { WALKTHROUGH_STEPS } from "@/lib/data/walkthrough";
import { spring, reducedFade } from "@/lib/motion";
import { Icon } from "@/components/Icon";

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const PAD = 8;

/**
 * Walkthrough — a spotlight tour over the REAL home screen. The spotlight
 * measures the live element (getBoundingClientRect) each step and on
 * scroll/resize, then morphs position/size to the next target with a spring
 * (not a disappear/reappear). The cut-out is a lit region, not a hard hole;
 * the tooltip is a glass panel, sized live via react-use-measure (a
 * ResizeObserver hook) so the above/below flip decision uses the tooltip's
 * REAL height instead of a hardcoded guess.
 */
export default function WalkthroughScreen() {
  const { next } = useOnboarding();
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  const [tooltipRef, tooltipBounds] = useMeasure();

  const current = WALKTHROUGH_STEPS[step];
  const isCreate = current.target === "create";
  const last = step === WALKTHROUGH_STEPS.length - 1;

  const measure = useCallback(() => {
    const el = document.querySelector<HTMLElement>(
      `[data-tour="${current.target}"]`
    );
    if (!el) return setRect(null);
    const r = el.getBoundingClientRect();
    // The overlay is absolutely positioned inside .device-screen (the phone
    // bezel clips it), not the viewport — rebase getBoundingClientRect's
    // viewport-relative coordinates onto that container so the spotlight
    // lands in the right place both in the desktop phone-frame presentation
    // and edge-to-edge on a real phone (where the container has no offset).
    const container = el.closest<HTMLElement>(".device-screen");
    const cr = container?.getBoundingClientRect();
    setRect({
      top: r.top - (cr?.top ?? 0),
      left: r.left - (cr?.left ?? 0),
      width: r.width,
      height: r.height,
    });
  }, [current.target]);

  useLayoutEffect(() => {
    const el = document.querySelector<HTMLElement>(
      `[data-tour="${current.target}"]`
    );
    el?.scrollIntoView({ block: "center", inline: "nearest" });
    const raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [current.target, measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [measure]);

  function advance() {
    if (last) next();
    else setStep((s) => s + 1);
  }

  // The phone screen's own height, not the browser viewport's — on desktop
  // the device frame is far shorter than the window.
  const screenHeight =
    typeof document !== "undefined"
      ? (document.querySelector(".device-screen")?.getBoundingClientRect()
          .height ?? window.innerHeight)
      : 800;
  // Fall back to a sensible estimate before the tooltip's real height is
  // measured (first paint, before ResizeObserver reports in).
  const tooltipHeight = tooltipBounds.height || 160;
  const below = rect
    ? rect.top + rect.height + tooltipHeight + PAD * 2 + 12 < screenHeight
    : true;
  const tooltipStyle: React.CSSProperties = rect
    ? below
      ? { top: rect.top + rect.height + PAD + 12 }
      : { bottom: screenHeight - rect.top + PAD + 12 }
    : { top: "40%" };

  return (
    <>
      <HomeScreen createMenuOpen={isCreate} />

      <div className="absolute inset-0 z-40">
        {rect ? (
          <motion.div
            className="absolute rounded-2xl"
            initial={false}
            animate={{
              top: rect.top - PAD,
              left: rect.left - PAD,
              width: rect.width + PAD * 2,
              height: rect.height + PAD * 2,
            }}
            transition={reduce ? reducedFade : spring.screen}
            style={{
              boxShadow:
                "0 0 0 9999px rgba(20,18,14,0.5), inset 0 0 0 1.5px rgba(255,255,255,0.9), 0 0 24px 4px rgba(255,122,51,0.3)",
            }}
          />
        ) : null}

        {/* Outer node owns centering; inner motion node owns opacity/y, so
            Framer's transform never clobbers the horizontal centering. */}
        <div
          className="absolute left-1/2 w-[20rem] max-w-[88vw] -translate-x-1/2"
          style={tooltipStyle}
        >
          <motion.div
            ref={tooltipRef}
            className="glass-3 rounded-card p-4"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduce ? reducedFade : spring.screen}
            role="dialog"
            aria-label={current.title}
          >
            <div className="mb-1 flex items-center gap-2 text-ink">
              <Icon name={current.icon} size={19} />
              <h3 className="text-lg font-medium">{current.title}</h3>
            </div>
            <p className="text-sm text-ink-soft">{current.body}</p>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-1">
                {WALKTHROUGH_STEPS.map((_, i) => (
                  <span
                    key={i}
                    className="h-1.5 rounded-full transition-all"
                    style={{
                      width: i === step ? 18 : 6,
                      background: i === step ? "var(--ink)" : "var(--line)",
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                {!last ? (
                  <button
                    onClick={next}
                    className="text-sm font-medium text-ink-soft hover:text-ink"
                  >
                    Skip
                  </button>
                ) : null}
                <button
                  onClick={advance}
                  className="pressable rounded-full bg-ink px-4 py-2 text-sm font-semibold text-[color:var(--accent-ink)]"
                >
                  {last ? "Finish" : "Next"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
