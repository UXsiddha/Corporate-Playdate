"use client";

import { useEffect, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

/**
 * Counts a numeral up to `target`, timed to roughly match a spring bar-fill
 * settling (~1.1s) so the number and the bar finish together. Reduced motion
 * jumps straight to the target — no animation to skip.
 */
export function useCountUp(
  target: number,
  opts?: { delay?: number; duration?: number }
) {
  const [value, setValue] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setValue(target);
      return;
    }
    const controls = animate(0, target, {
      duration: opts?.duration ?? 1.1,
      delay: opts?.delay ?? 0,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, reduce, opts?.delay, opts?.duration]);

  return value;
}
