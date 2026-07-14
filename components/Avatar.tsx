/**
 * Initials-in-a-circle. Replaces emoji avatars entirely — plain text on a
 * lit warm-gradient disc, sized/elevated like any other glass element.
 */
export function Avatar({
  initials,
  size = 48,
  elevation = 2,
  className = "",
}: {
  initials: string;
  size?: number;
  elevation?: 1 | 2 | 3;
  className?: string;
}) {
  return (
    <div
      className={`pane-${elevation} flex shrink-0 items-center justify-center rounded-full font-display font-semibold text-ink ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}

// ---------------------------------------------------------------------------

/**
 * A tasteful, varied palette for OTHER people's avatars — Corporate Twins,
 * anyone shown as a match. Distinct hues so people read as individuals in a
 * list (the whole point of "persona"), but all mid-saturation/similar
 * lightness so the set still feels designed rather than a rainbow grab-bag.
 * Deliberately not used for the user's own avatar (see ProfileScreen) — a
 * flat/neutral treatment there keeps the focus on people you're meeting.
 *
 * Both stops of every gradient are verified >=4.5:1 contrast against the
 * white initials text (computed, not eyeballed) — earlier lighter stops
 * looked nicer in isolation but dropped as low as 1.4:1, which would have
 * made initials unreadable wherever they landed on the lighter side.
 */
const PERSONA_PALETTE = [
  "linear-gradient(135deg, #bd5322 0%, #7d2803 100%)",
  "linear-gradient(135deg, #7457c2 0%, #462a8f 100%)",
  "linear-gradient(135deg, #297f68 0%, #094a38 100%)",
  "linear-gradient(135deg, #9c6720 0%, #693f0d 100%)",
  "linear-gradient(135deg, #5568b8 0%, #2e3b73 100%)",
  "linear-gradient(135deg, #b03f61 0%, #7c243d 100%)",
];

/** Deterministic so the same person gets the same color everywhere. */
function personaGradient(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return PERSONA_PALETTE[hash % PERSONA_PALETTE.length];
}

export function PersonaAvatar({
  initials,
  seed,
  size = 44,
  className = "",
}: {
  initials: string;
  seed: string;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-display font-semibold text-white ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: personaGradient(seed),
        boxShadow: "var(--shadow-1)",
      }}
    >
      {initials}
    </div>
  );
}
