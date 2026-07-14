import type { CategoryDef, RollupBucket } from "@/lib/types";

/**
 * Interest taxonomy — matches the original product spec's Appendix A.
 * Parent categories (`hasSubcategories: true`) queue a chip-refinement screen
 * after category selection; flat categories skip straight through. This
 * drives both the category swipe deck and the subsequent subcategory chips.
 */
export const TAXONOMY: CategoryDef[] = [
  // ---- Parent categories — subcategory selection required ----
  {
    id: "sports",
    label: "Sports",
    icon: "trophy",
    prompt: "Into sports?",
    blurb: "Pickup games, weekend leagues, and friendly competition.",
    hasSubcategories: true,
    subcategories: [
      { id: "badminton", label: "Badminton", icon: "feather" },
      { id: "cricket", label: "Cricket", icon: "medal" },
      { id: "football", label: "Football", icon: "footprints" },
      { id: "basketball", label: "Basketball", icon: "users" },
      { id: "table-tennis", label: "Table Tennis", icon: "circleDot" },
      { id: "tennis", label: "Tennis", icon: "target" },
      { id: "volleyball", label: "Volleyball", icon: "volleyball" },
      { id: "chess", label: "Chess", icon: "puzzle" },
    ],
  },
  {
    id: "fitness",
    label: "Fitness",
    icon: "dumbbell",
    prompt: "Chase a good sweat?",
    blurb: "Strength, sweat, and showing up for yourself.",
    hasSubcategories: true,
    subcategories: [
      { id: "strength-training", label: "Strength Training", icon: "dumbbell" },
      { id: "gym", label: "Gym / Weight Training", icon: "repeat" },
      { id: "yoga", label: "Yoga", icon: "flower" },
      { id: "pilates", label: "Pilates", icon: "personStanding" },
      { id: "crossfit", label: "CrossFit / Functional", icon: "repeat" },
      { id: "zumba", label: "Zumba / Dance Fitness", icon: "music" },
    ],
  },
  {
    id: "activity",
    label: "Activity",
    icon: "footprints",
    prompt: "Love being outdoors?",
    blurb: "Outdoors, in motion, chasing a personal best.",
    hasSubcategories: true,
    subcategories: [
      { id: "swimming", label: "Swimming", icon: "waves" },
      { id: "running", label: "Running", icon: "footprints" },
      { id: "cycling", label: "Cycling", icon: "bike" },
      { id: "trekking", label: "Trekking / Hiking", icon: "tent" },
      { id: "skating", label: "Skating", icon: "wind" },
    ],
  },
  {
    id: "mindfulness",
    label: "Mindfulness",
    icon: "flower",
    prompt: "Into slowing down?",
    blurb: "Slowing down, on purpose.",
    hasSubcategories: true,
    subcategories: [
      { id: "meditation", label: "Meditation", icon: "sparkles" },
      { id: "breathwork", label: "Breathwork", icon: "wind" },
      { id: "journaling", label: "Journaling", icon: "pencil" },
    ],
  },
  {
    id: "gaming",
    label: "Gaming",
    icon: "joystick",
    prompt: "Down for game night?",
    blurb: "Game nights, strategy, and friendly rivalries.",
    hasSubcategories: true,
    subcategories: [
      { id: "board-games", label: "Board Games", icon: "dice" },
      { id: "video-games", label: "Video Games", icon: "joystick" },
      { id: "chess-puzzles", label: "Chess Puzzles / Strategy", icon: "puzzle" },
    ],
  },

  // ---- Flat categories — no subcategory ----
  {
    id: "reading",
    label: "Reading",
    icon: "book",
    prompt: "Always got a book going?",
    blurb: "Book clubs and quiet corners.",
    hasSubcategories: false,
  },
  {
    id: "music",
    label: "Music",
    icon: "music",
    prompt: "Music your thing?",
    blurb: "Jam sessions and after-hours sets.",
    hasSubcategories: false,
  },
  {
    id: "photography",
    label: "Photography",
    icon: "camera",
    prompt: "Chase good light?",
    blurb: "Photo walks and golden-hour light.",
    hasSubcategories: false,
  },
  {
    id: "cooking",
    label: "Cooking / Baking",
    icon: "cooking",
    prompt: "Cook to unwind?",
    blurb: "Supper clubs and kitchen experiments.",
    hasSubcategories: false,
  },
  {
    id: "travel",
    label: "Travel",
    icon: "plane",
    prompt: "Always planning a trip?",
    blurb: "Weekend trips and spontaneous plans.",
    hasSubcategories: false,
  },
  {
    id: "art-craft",
    label: "Art & Craft",
    icon: "palette",
    prompt: "Like making things?",
    blurb: "Making things with your hands.",
    hasSubcategories: false,
  },
  {
    id: "volunteering",
    label: "Volunteering",
    icon: "volunteer",
    prompt: "Enjoy giving back?",
    blurb: "Giving back, together.",
    hasSubcategories: false,
  },
  {
    id: "movies",
    label: "Movies & Entertainment",
    icon: "movies",
    prompt: "Movie nights your vibe?",
    blurb: "Screening nights and watch parties.",
    hasSubcategories: false,
  },
];

export function getCategory(id: string): CategoryDef | undefined {
  return TAXONOMY.find((c) => c.id === id);
}

const ACTIVE_CATEGORY_IDS = new Set(["sports", "fitness", "activity"]);

/**
 * Gates the Devices (live-tracking permission) screen: only worth asking
 * for if the user picked a physically-active category during Interests.
 */
export function wantsDeviceTracking(categoryIds: string[]): boolean {
  return categoryIds.some((id) => ACTIVE_CATEGORY_IDS.has(id));
}

/**
 * Maps each TAXONOMY category to the rollup bucket it best represents —
 * feeds the Persona screen's archetype assignment from real category picks
 * rather than a separate scoring quiz.
 */
const CATEGORY_TO_BUCKET: Record<string, RollupBucket> = {
  sports: "move-play",
  fitness: "move-play",
  activity: "move-play",
  reading: "learn-grow",
  mindfulness: "learn-grow",
  gaming: "create-express",
  music: "create-express",
  photography: "create-express",
  "art-craft": "create-express",
  travel: "explore-life",
  cooking: "explore-life",
  movies: "explore-life",
  volunteering: "explore-life",
};

const BUCKET_FLOOR = 15;

/** Tallies picked categories per bucket, normalized to 0-100 with a floor
 *  so every bucket reads as "some", not literally empty. */
export function categoriesToBucketScores(
  categoryIds: string[]
): Record<RollupBucket, number> {
  const counts: Record<RollupBucket, number> = {
    "move-play": 0,
    "learn-grow": 0,
    "create-express": 0,
    "explore-life": 0,
  };
  for (const id of categoryIds) {
    const bucket = CATEGORY_TO_BUCKET[id];
    if (bucket) counts[bucket] += 1;
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  const result = {} as Record<RollupBucket, number>;
  for (const bucket of Object.keys(counts) as RollupBucket[]) {
    result[bucket] = Math.round(
      BUCKET_FLOOR + (counts[bucket] / total) * (100 - BUCKET_FLOOR)
    );
  }
  return result;
}
