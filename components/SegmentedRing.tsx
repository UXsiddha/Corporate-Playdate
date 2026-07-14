"use client";

import { motion, useReducedMotion } from "framer-motion";
import { spring, reducedFade } from "@/lib/motion";

/**
 * A segmented progress ring — one arc per item, each its own color. This is
 * the app's one Eight-Sleep-inspired signature moment: real information (one
 * segment per thing the ring represents), not decoration borrowed for its
 * own sake. Segments draw in with a staggered spring, each starting from the
 * angle its position in the ring implies.
 */
export function SegmentedRing({
  segments,
  size = 148,
  strokeWidth = 9,
  gapDeg = 10,
  children,
}: {
  segments: { color: string }[];
  size?: number;
  strokeWidth?: number;
  gapDeg?: number;
  children?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const r = (size - strokeWidth) / 2;
  const n = Math.max(segments.length, 1);
  const gap = n > 1 ? gapDeg : 0;
  const segDeg = (360 - n * gap) / n;
  const segFraction = segDeg / 360;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--line)"
          strokeWidth={strokeWidth}
        />
        {segments.map((seg, i) => {
          const startDeg = i * (segDeg + gap);
          return (
            <motion.circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              pathLength={1}
              style={{
                strokeDasharray: `${segFraction} 1`,
                rotate: `${startDeg}deg`,
                transformOrigin: "50% 50%",
              }}
              initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={
                reduce ? reducedFade : { ...spring.card, delay: 0.1 + i * 0.1 }
              }
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
