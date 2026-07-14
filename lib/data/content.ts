import type { ProfileDraft } from "@/lib/types";
import type { IconName } from "@/components/Icon";

/** Mock "verified identity" auto-populated on the Profile screen (from LinkedIn/work email). */
export const MOCK_PROFILE: ProfileDraft = {
  initials: "AS",
  name: "Aarav Sharma",
  title: "Senior Product Designer",
  company: "Northwind Labs",
  tenure: "3 yrs · Design",
  verified: true,
  location: "Bengaluru",
  about: "Believes the best ideas happen after 5pm.",
};

/** Splash: 5 work→life icon morph pairs (phase 0 -> phase 1). */
export const SPLASH_ICON_PAIRS: { work: IconName; life: IconName }[] = [
  { work: "briefcase", life: "dumbbell" },
  { work: "laptop", life: "camera" },
  { work: "phone", life: "music" },
  { work: "paperclip", life: "palette" },
  { work: "calendar", life: "plane" },
];

/** Login: verification status lines, revealed one at a time. */
export const LOGIN_STEPS: string[] = [
  "Identity verified",
  "Finding your workplace",
  "Finding similar professionals",
  "Building your community",
];

// ----- Summary screen mock content -----------------------------------------

export interface TwinCard {
  name: string;
  initials: string;
  match: number;
  reasons: string[];
}

export const SUMMARY_TWINS: TwinCard[] = [
  {
    name: "Meera K.",
    initials: "MK",
    match: 94,
    reasons: ["Same function: Design", "Both into Racquet Sports", "Joined 3 yrs apart"],
  },
  {
    name: "Devon R.",
    initials: "DR",
    match: 88,
    reasons: ["Same industry", "Shared: Run & Ride", "Similar experience band"],
  },
  {
    name: "Sana P.",
    initials: "SP",
    match: 85,
    reasons: ["Both new to Bengaluru", "Shared: Create & Capture"],
  },
];

export interface CommunityCard {
  id: string;
  name: string;
  members: number;
  icon: IconName;
}

export const SUMMARY_COMMUNITIES: CommunityCard[] = [
  { id: "run", name: "Northwind Run Club", members: 128, icon: "footprints" },
  { id: "badminton", name: "Smash Squad", members: 64, icon: "feather" },
  { id: "photo", name: "After Hours Photo Walk", members: 41, icon: "camera" },
];

export interface SideQuest {
  id: string;
  name: string;
  when: string;
  icon: IconName;
}

export const SUMMARY_SIDEQUESTS: SideQuest[] = [
  { id: "5k", name: "Sunrise 5K by the lake", when: "Sat, 8:00 AM", icon: "footprints" },
  { id: "boardgames", name: "Board Game Night", when: "Thu, 7:30 PM", icon: "dice" },
  { id: "jam", name: "Rooftop Jam Session", when: "Fri, 9:00 PM", icon: "music" },
];

export interface TrendingItem {
  icon: IconName;
  text: string;
}

export const TRENDING_AT_WORK: TrendingItem[] = [
  { icon: "feather", text: "Smash Squad added a Friday ladder" },
  { icon: "trophy", text: "Step Challenge — 212 colleagues in" },
  { icon: "camera", text: "Photo Walk hit 41 members" },
  { icon: "footprints", text: "Run Club PR broken this week" },
];
