import type { ScreenId } from "@/lib/types";

/**
 * Fixed screen order. One conditional branch: `devices` only appears when
 * the user picked a physically-active category during `interests` (see
 * lib/data/taxonomy.wantsDeviceTracking). The branch is resolved in the
 * reducer's `next` logic, not by flattening this list.
 */
export const SCREEN_ORDER: ScreenId[] = [
  "intro",
  "splash",
  "login",
  "profile",
  "interests",
  "persona",
  "devices",
  "reveal",
  "summary",
  "walkthrough",
  "home",
];

/**
 * Screens that display the progress indicator. Rendered as a constant dot
 * set; when `devices` is skipped, its dot simply never becomes active
 * (interests → reveal → summary), which keeps the indicator stable.
 */
export const PROGRESS_STEPS: ScreenId[] = [
  "login",
  "profile",
  "interests",
  "devices",
  "summary",
];

export function showsProgress(screen: ScreenId): boolean {
  return PROGRESS_STEPS.includes(screen);
}

export function progressIndex(screen: ScreenId): number {
  return PROGRESS_STEPS.indexOf(screen);
}
