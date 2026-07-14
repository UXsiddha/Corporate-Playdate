"use client";

import { PROGRESS_STEPS, progressIndex } from "@/lib/flow";
import type { ScreenId } from "@/lib/types";

/**
 * Fixed 6-dot indicator. Shown only on tracked screens (login, profile,
 * interests, events, devices, summary). When `devices` is skipped, its dot
 * simply never activates — the count stays at 6.
 */
export default function Progress({ screen }: { screen: ScreenId }) {
  const active = progressIndex(screen);
  return (
    <div
      className="flex items-center justify-center gap-1.5 py-3"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={PROGRESS_STEPS.length}
      aria-valuenow={active + 1}
    >
      {PROGRESS_STEPS.map((_, i) => (
        <span
          key={i}
          className="h-1.5 rounded-full transition-all"
          style={{
            width: i === active ? 24 : 6,
            background:
              i === active ? "var(--ink)" : i < active ? "var(--ink-faint)" : "var(--line)",
          }}
        />
      ))}
    </div>
  );
}
