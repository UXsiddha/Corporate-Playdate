import type { DeviceOption } from "@/lib/types";

/**
 * Devices screen (conditional). FRAMING FLAG: the reference recording frames
 * this as "Enable Live Tracking — track metrics, and climb the leaderboard"
 * (gamified/leaderboard angle), which supersedes a plain "smarter matches"
 * framing. We build the leaderboard framing here; confirm which to keep — the
 * two are intentionally NOT merged.
 */
export const DEVICES_COPY = {
  title: "Enable Live Tracking",
  subtitle: "Track your metrics, and climb the leaderboard.",
};

export const DEVICES: DeviceOption[] = [
  {
    id: "apple-health",
    name: "Sync Apple Health",
    icon: "heartPulse",
    reason: "Auto-log workouts and steps toward challenges.",
  },
  {
    id: "bluetooth",
    name: "Scan Bluetooth Devices",
    icon: "bluetooth",
    reason: "Connect a watch or band for live stats.",
  },
];
