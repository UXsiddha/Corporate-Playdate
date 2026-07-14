"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useReducer,
} from "react";
import type { ProfileDraft, ScreenId } from "@/lib/types";
import { MOCK_PROFILE } from "@/lib/data/content";
import { wantsDeviceTracking } from "@/lib/data/taxonomy";

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

export interface OnboardingState {
  screen: ScreenId;
  authMethod: "linkedin" | "email" | null;
  profile: ProfileDraft;
  /** Category ids the user picked during Interests. */
  selectedCategories: string[];
  /** Subcategory ids picked per parent category id, via chips. */
  selectedSubcategories: Record<string, string[]>;
  connectedDevice: string | null;
  /**
   * Set while the "arrival" bloom transition (Reveal → the rest of the app)
   * is playing, so the overlay — rendered above Stage, outside any single
   * screen's lifecycle — can survive the Reveal→Summary unmount/remount and
   * grow seamlessly through it. Null the rest of the time.
   */
  arrivalOrigin: { x: number; y: number } | null;
}

const initialState: OnboardingState = {
  screen: "intro",
  authMethod: null,
  profile: { ...MOCK_PROFILE },
  selectedCategories: [],
  selectedSubcategories: {},
  connectedDevice: null,
  arrivalOrigin: null,
};

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

type Action =
  | { type: "GOTO"; screen: ScreenId }
  | { type: "NEXT" }
  | { type: "SET_AUTH"; method: "linkedin" | "email" }
  | { type: "UPDATE_PROFILE"; patch: Partial<ProfileDraft> }
  | { type: "SET_CATEGORIES"; ids: string[] }
  | { type: "SET_SUBCATEGORIES"; categoryId: string; subIds: string[] }
  | { type: "CONNECT_DEVICE"; id: string }
  | { type: "ARRIVE"; origin: { x: number; y: number } }
  | { type: "ARRIVED" }
  | { type: "RESET" };

// ---------------------------------------------------------------------------
// Navigation: resolve the next screen, honoring the conditional devices branch.
// ---------------------------------------------------------------------------

function computeNext(state: OnboardingState): ScreenId {
  switch (state.screen) {
    case "intro":
      return "splash";
    case "splash":
      return "login";
    case "login":
      // The profile-review overview only makes sense off the rich data a
      // LinkedIn login carries (photo, title, company, tenure). A work-email
      // login has none of that to review, so it skips straight to Interests
      // — matches the original spec's domain-email flow.
      return state.authMethod === "linkedin" ? "profile" : "interests";
    case "profile":
      return "interests";
    case "interests":
      return "persona";
    case "persona":
      return wantsDeviceTracking(state.selectedCategories) ? "devices" : "reveal";
    case "devices":
      return "reveal";
    case "reveal":
      return "summary";
    case "summary":
      return "walkthrough";
    case "walkthrough":
      return "home";
    case "home":
      return "home"; // terminal (Replay uses RESET)
  }
}

function reducer(state: OnboardingState, action: Action): OnboardingState {
  switch (action.type) {
    case "GOTO":
      return { ...state, screen: action.screen };
    case "NEXT":
      return { ...state, screen: computeNext(state) };
    case "SET_AUTH":
      return { ...state, authMethod: action.method };
    case "UPDATE_PROFILE":
      return { ...state, profile: { ...state.profile, ...action.patch } };
    case "SET_CATEGORIES":
      return { ...state, selectedCategories: action.ids };
    case "SET_SUBCATEGORIES":
      return {
        ...state,
        selectedSubcategories: {
          ...state.selectedSubcategories,
          [action.categoryId]: action.subIds,
        },
      };
    case "CONNECT_DEVICE":
      return { ...state, connectedDevice: action.id };
    case "ARRIVE":
      return { ...state, arrivalOrigin: action.origin };
    case "ARRIVED":
      return { ...state, arrivalOrigin: null };
    case "RESET":
      return { ...initialState, profile: { ...MOCK_PROFILE } };
  }
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface OnboardingContextValue {
  state: OnboardingState;
  dispatch: React.Dispatch<Action>;
  next: () => void;
  goto: (screen: ScreenId) => void;
  reset: () => void;
  /** Triggers the arrival bloom transition, then advances after it's underway. */
  arrive: (origin: { x: number; y: number }) => void;
}

const Ctx = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Guards against a screen-transition CTA firing NEXT more than once before
  // the resulting screen change is reflected (double-tap, a stray duplicate
  // event, etc.) — useReducer applies dispatches sequentially against
  // progressively-updated state, so an un-guarded double-fire would silently
  // fast-forward through more than one screen. Released once state.screen
  // actually changes.
  const advancingRef = React.useRef(false);
  React.useEffect(() => {
    advancingRef.current = false;
  }, [state.screen]);

  const value = useMemo<OnboardingContextValue>(
    () => ({
      state,
      dispatch,
      next: () => {
        if (advancingRef.current) return;
        advancingRef.current = true;
        dispatch({ type: "NEXT" });
      },
      goto: (screen) => dispatch({ type: "GOTO", screen }),
      reset: () => dispatch({ type: "RESET" }),
      arrive: (origin) => {
        dispatch({ type: "ARRIVE", origin });
        // The bloom holds at full coverage from ~30% to ~52% of its 1.05s
        // run (see .animate-arrival-bloom) — swap the screen in the middle
        // of that hold so the cut always happens under full opaque cover,
        // never mid-reveal.
        setTimeout(() => {
          if (!advancingRef.current) {
            advancingRef.current = true;
            dispatch({ type: "NEXT" });
          }
        }, 380);
        // Clear once the full bloom animation has finished.
        setTimeout(() => dispatch({ type: "ARRIVED" }), 1100);
      },
    }),
    [state]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useOnboarding() {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error("useOnboarding must be used within OnboardingProvider");
  return ctx;
}
