"use client";

/**
 * The world behind the glass — daylight version. A fixed, full-viewport warm
 * ivory scene with a low 5pm sun top-right the glass refracts: a soft peach
 * bloom, a faint amber ground-glow bottom-left, and two slow-drifting veils.
 * Kept deliberately subtle (light mode reads as bright/airy, not moody) — but
 * present, because glass over flat colour has nothing to refract.
 *
 * `boost` (0–1) lets the splash intensify the light during the 4:59 → 5:00
 * clock-out without re-implementing the scene.
 */
export default function Atmosphere({ boost = 0 }: { boost?: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {/* The 5pm sun — top-right, warm, low-angle. */}
      <div
        data-drift
        className="absolute -right-[16%] -top-[14%] h-[58vh] w-[58vh] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, rgba(255,201,138," +
            (0.55 + boost * 0.3) +
            ") 0%, rgba(255,122,51," +
            (0.28 + boost * 0.25) +
            ") 36%, rgba(255,122,51,0) 70%)",
          animation: "drift 18s ease-in-out infinite",
          transition: "background 900ms ease",
        }}
      />
      {/* Ground bloom — bottom-left, soft amber veil. */}
      <div
        data-drift
        className="absolute -bottom-[20%] -left-[14%] h-[50vh] w-[50vh] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,178,110,0.22) 0%, rgba(255,178,110,0) 68%)",
          animation: "drift 24s ease-in-out infinite reverse",
        }}
      />
      {/* Faint high veil for depth. */}
      <div
        data-drift
        className="absolute left-[10%] top-[26%] h-[24vh] w-[24vh] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,214,168,0.16) 0%, rgba(255,214,168,0) 70%)",
          animation: "drift 28s ease-in-out infinite",
        }}
      />
    </div>
  );
}
