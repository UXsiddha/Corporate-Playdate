import type { IconName } from "@/components/Icon";

// ---------------------------------------------------------------------------
// Core domain types for the Clocked Out onboarding flow.
// ---------------------------------------------------------------------------

// ----- Interest taxonomy (screen: interests) --------------------------------
// Matches the original product spec's Appendix A: parent categories carry
// subcategories (min 1 required once a parent is picked); flat categories
// don't. Selection is direct and explicit — swipe/chip, no silent scoring.

export interface SubcategoryDef {
  id: string;
  label: string;
  icon: IconName;
}

export interface CategoryDef {
  id: string;
  label: string;
  icon: IconName;
  /**
   * A conversational question ("Into sports?") shown as the swipe card's
   * headline — the swipe deck reads like a quick back-and-forth about you,
   * not a checklist of category nouns. Falls back to `label` if absent.
   */
  prompt?: string;
  /** One-line description shown on the category swipe card. */
  blurb: string;
  hasSubcategories: boolean;
  subcategories?: SubcategoryDef[];
}

// ----- Rollup buckets ---------------------------------------------------------
// The four Personalized-Reveal buckets, now driven by picked TAXONOMY
// categories (see lib/data/taxonomy.categoriesToBucketScores) rather than a
// separate scoring quiz — feeds Persona archetype assignment.

export type RollupBucket =
  | "move-play"
  | "learn-grow"
  | "create-express"
  | "explore-life";

// ----- Persona (screen: persona) ---------------------------------------------
// A themed archetype card assigned from the user's highest-scoring rollup
// bucket — the "member card" payoff between the Personalized Reveal and the
// rest of onboarding.

/** One run of the description — `emphasis` spans render as a weighted,
 *  ink-colored highlight rather than plain body text. */
export interface PersonaDescriptionPart {
  text: string;
  emphasis?: boolean;
}

export interface PersonaDef {
  id: RollupBucket;
  name: string;
  /** The persona's ambient wash color for the full-screen reveal — one of
   *  the established warm tones from lib/data/categoryArt, not a new hue. */
  glow: string;
  /** Eyebrow chip copy, e.g. "Based on what you're into". */
  eyebrowLabel: string;
  /** Uppercase section label above the emblem, e.g. "Your workplace alias". */
  sectionLabel: string;
  /** Supporting line under the section label. */
  subline: string;
  description: PersonaDescriptionPart[];
  quote: string;
  icon: IconName;
  /** Label for the first stat chip (value is computed at render time). */
  matchLabel: string;
  /** Label for the second stat chip. */
  vibeLabel: string;
  /** One-word vibe shown as the second stat chip's value. */
  vibe: string;
}

// ----- Devices --------------------------------------------------------------

export interface DeviceOption {
  id: string;
  name: string;
  icon: IconName;
  reason: string;
}

// ----- Walkthrough ----------------------------------------------------------

export interface WalkthroughStep {
  /** data-tour attribute of the real home-screen element to spotlight. */
  target: string;
  icon: IconName;
  title: string;
  body: string;
}

// ----- Screens / flow -------------------------------------------------------

export type ScreenId =
  | "intro"
  | "splash"
  | "login"
  | "profile"
  | "interests"
  | "persona"
  | "devices"
  | "reveal"
  | "summary"
  | "walkthrough"
  | "home";

export interface ProfileDraft {
  /** Initials rendered in an Avatar circle — no emoji avatars. */
  initials: string;
  name: string;
  /** Editable — "position" per the user's explicit request. */
  title: string;
  /** Editable — "corporate" per the user's explicit request. */
  company: string;
  tenure: string;
  verified: boolean;
  location: string;
  /** Editable one-line tagline shown on the back of the profile card. */
  about: string;
}
