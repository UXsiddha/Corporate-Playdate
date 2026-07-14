import type { WalkthroughStep } from "@/lib/types";

/**
 * Nine coach-mark stops, order-dependent. `target` matches a data-tour="..."
 * attribute on the REAL home screen element (components/home/HomeScreen). The
 * overlay measures each element live (getBoundingClientRect) so the spotlight
 * survives scroll and real content, and morphs between targets with a spring.
 */
export const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    target: "toggle",
    icon: "globe",
    title: "Global & Local",
    body: "Switch between everyone on Clocked Out and just your company.",
  },
  {
    target: "calendar",
    icon: "calendar",
    title: "Your Calendar",
    body: "Every event and challenge you've joined, in one place.",
  },
  {
    target: "search",
    icon: "search",
    title: "Search",
    body: "Find people, communities, events, and challenges fast.",
  },
  {
    target: "twins",
    icon: "users",
    title: "Corporate Twins",
    body: "The colleagues who match you best, once you've clocked out.",
  },
  {
    target: "communities",
    icon: "layers",
    title: "Communities",
    body: "Interest groups you can join and show up for.",
  },
  {
    target: "tab-discover",
    icon: "compass",
    title: "Discover",
    body: "Your home base — a feed tuned to what you love.",
  },
  {
    target: "feed",
    icon: "feed",
    title: "Your Feed",
    body: "Fresh events, wins, and moments from your people.",
  },
  {
    target: "create",
    icon: "plus",
    title: "Create",
    body: "Start an event or a challenge — tap to see your quick actions.",
  },
  {
    target: "tab-profile",
    icon: "profile",
    title: "Your Profile",
    body: "Your after-work identity, badges, and stats live here.",
  },
];
