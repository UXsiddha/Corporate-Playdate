/**
 * Shared warm gradient set every category card cycles through, indexed by
 * the category's position in TAXONOMY — so a given category renders with
 * the exact same art in the Interests swipe deck and the Reveal stack-up.
 * That continuity is what makes Reveal read as "here's what you just
 * picked" rather than a re-generated illustration of the same idea.
 */
export const CATEGORY_ART: string[] = [
  "radial-gradient(120% 90% at 75% 12%, #ffb26b 0%, #e8531f 42%, #6e2410 100%)",
  "radial-gradient(120% 90% at 75% 12%, #ffc499 0%, #d6653f 42%, #5c2418 100%)",
  "radial-gradient(120% 90% at 75% 12%, #ffdb9e 0%, #dd9330 42%, #6b3a12 100%)",
  "radial-gradient(120% 90% at 75% 12%, #ffd9a0 0%, #c9862f 42%, #4a2a12 100%)",
  "radial-gradient(120% 90% at 75% 12%, #ffcf8a 0%, #b8722a 42%, #4a2a12 100%)",
  "radial-gradient(120% 90% at 75% 12%, #ffb99e 0%, #c74a3f 42%, #521e18 100%)",
];

/** Solid mid-tones of the same gradients — ring segments, small accents. */
export const CATEGORY_RING_COLOR: string[] = [
  "#e8531f",
  "#d6653f",
  "#dd9330",
  "#c9862f",
  "#b8722a",
  "#c74a3f",
];

export function categoryArt(index: number): string {
  return CATEGORY_ART[index % CATEGORY_ART.length];
}

export function categoryRingColor(index: number): string {
  return CATEGORY_RING_COLOR[index % CATEGORY_RING_COLOR.length];
}
