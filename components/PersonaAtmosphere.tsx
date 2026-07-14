"use client";

/**
 * The full-screen wash behind the persona reveal — two soft, slow-drifting
 * blooms tinted with the persona's own warm glow color, using the same
 * `drift` keyframe Atmosphere.tsx spends on Splash. `color` swaps with a
 * background-color transition (not a hard cut) so a persona re-assignment
 * never jumps.
 */
export function PersonaAtmosphere({ color }: { color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div
        className="absolute -right-[22%] -top-[18%] h-[62vh] w-[62vh] rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle at 55% 40%, ${color}66 0%, ${color}33 42%, transparent 72%)`,
          animation: "drift 20s ease-in-out infinite",
          transition: "background 900ms ease",
        }}
      />
      <div
        className="absolute -bottom-[24%] -left-[18%] h-[54vh] w-[54vh] rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${color}29 0%, transparent 68%)`,
          animation: "drift 26s ease-in-out infinite reverse",
          transition: "background 900ms ease",
        }}
      />
    </div>
  );
}
