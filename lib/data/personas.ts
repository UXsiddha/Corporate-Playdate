import type { PersonaDef, RollupBucket } from "@/lib/types";

/** One persona per rollup bucket, assigned by whichever the user scored highest. */
export const PERSONAS: PersonaDef[] = [
  {
    id: "move-play",
    name: "The Trailblazer",
    // Warm tones borrowed from lib/data/categoryArt's established palette —
    // one per persona, so the full-screen reveal feels personalized without
    // inventing brand-new hues outside the app's warm/amber family.
    glow: "#e8531f",
    eyebrowLabel: "Based on what you're into",
    sectionLabel: "Your workplace alias",
    subline: "This is how we see you in the community",
    description: [
      { text: "You don't just show up; you " },
      { text: "set the pace", emphasis: true },
      {
        text: ". Your energy turns a quiet Friday into a pickup game everyone remembers.",
      },
    ],
    quote: "You find momentum in motion.",
    icon: "footprints",
    matchLabel: "Match",
    vibeLabel: "Vibe",
    vibe: "Energetic",
  },
  {
    id: "learn-grow",
    name: "The Deep Diver",
    glow: "#dd9330",
    eyebrowLabel: "Based on what you're into",
    sectionLabel: "Your workplace alias",
    subline: "This is how we see you in the community",
    description: [
      { text: "You don't skim the surface; you go looking for the " },
      { text: "why", emphasis: true },
      {
        text: ". Your curiosity turns a coffee break into a real conversation.",
      },
    ],
    quote: "You find the answer worth asking for.",
    icon: "book",
    matchLabel: "Match",
    vibeLabel: "Vibe",
    vibe: "Curious",
  },
  {
    id: "create-express",
    name: "The Storyteller",
    glow: "#c74a3f",
    eyebrowLabel: "Based on what you're into",
    sectionLabel: "Your workplace alias",
    subline: "This is how we see you in the community",
    description: [
      { text: "You don't just notice things; you " },
      { text: "frame them", emphasis: true },
      { text: ". Your eye turns an ordinary walk into something worth sharing." },
    ],
    quote: "You find the shot everyone else walks past.",
    icon: "camera",
    matchLabel: "Match",
    vibeLabel: "Vibe",
    vibe: "Observant",
  },
  {
    id: "explore-life",
    name: "The Wanderer",
    glow: "#b8722a",
    eyebrowLabel: "Based on what you're into",
    sectionLabel: "Your workplace alias",
    subline: "This is how we see you in the community",
    description: [
      { text: "You don't wait for plans to be perfect; you " },
      { text: "just go", emphasis: true },
      { text: ". Your spontaneity turns a free evening into a story worth telling." },
    ],
    quote: "You find the adventure in the everyday.",
    icon: "compass",
    matchLabel: "Match",
    vibeLabel: "Vibe",
    vibe: "Adventurous",
  },
];

/** Highest-scoring bucket wins; ties resolve to bucket declaration order. */
export function assignPersona(
  bucketScores: Record<RollupBucket, number>
): PersonaDef {
  const topBucket = (Object.entries(bucketScores) as [RollupBucket, number][]).sort(
    (a, b) => b[1] - a[1]
  )[0][0];
  return PERSONAS.find((p) => p.id === topBucket) ?? PERSONAS[0];
}

/** Deterministic, persona-seeded "signals analyzed" flavor stat for the
 *  reveal card's eyebrow — same hash technique as the matchup deck's mock
 *  social-proof counts (see InterestsScreen's loveCount), scaled to read as
 *  a substantial number for the reveal moment rather than a raw category
 *  count. */
export function signalsAnalyzed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return 900 + (hash % 500);
}
