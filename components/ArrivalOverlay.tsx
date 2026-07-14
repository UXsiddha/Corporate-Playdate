"use client";

import { useOnboarding } from "@/context/OnboardingContext";

/**
 * The one deliberately larger flourish in the app — the moment onboarding's
 * "overview" hands off into the real app. A warm bloom grows from wherever
 * the user pressed "Get Started," covers the screen, and the next screen is
 * revealed from within the light rather than a plain cut.
 *
 * Rendered as a sibling of <Stage/> (not inside RevealScreen), so it isn't
 * torn down when Reveal unmounts partway through — a plain CSS animation
 * (see .animate-arrival-bloom) that keeps running regardless of what screen
 * is mounted underneath it.
 */
export function ArrivalOverlay() {
  const { state } = useOnboarding();
  const origin = state.arrivalOrigin;

  if (!origin) return null;

  return (
    <div
      key={`${origin.x}-${origin.y}`}
      aria-hidden
      className="pointer-events-none absolute z-[100] rounded-full animate-arrival-bloom"
      style={{
        left: origin.x,
        top: origin.y,
        // Solid through most of the radius (this is what has to fully mask
        // the screen swap underneath) — only the outer rim feathers to
        // transparent, so the disc still reads as a soft bloom rather than
        // a hard-edged shape, without giving up coverage where it matters.
        background:
          "radial-gradient(circle, var(--sun) 0%, var(--sun) 55%, var(--amber) 80%, rgba(255,122,51,0) 100%)",
      }}
    />
  );
}
