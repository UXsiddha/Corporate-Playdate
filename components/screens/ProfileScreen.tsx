"use client";

import { useOnboarding } from "@/context/OnboardingContext";
import { Button } from "@/components/ui";
import { ProfileCard } from "@/components/ProfileCard";
import Progress from "@/components/Progress";

/**
 * Profile overview — shown only after a LinkedIn login (see
 * OnboardingContext.computeNext), since it exists to review data LinkedIn
 * actually supplied. A collectible-card presentation: tap "Edit details" (or
 * swipe the card) to flip it in 3D and fix Position / Company / About inline
 * — see components/ProfileCard.tsx for the flip mechanics.
 */
export default function ProfileScreen() {
  const { state, next } = useOnboarding();

  return (
    <div className="app-frame px-6">
      <Progress screen="profile" />

      <div className="flex flex-1 flex-col justify-center">
        <div className="animate-fade-up" style={{ animationDelay: "40ms" }}>
          <ProfileCard profile={state.profile} />
        </div>
      </div>

      <div className="pb-10 pt-4">
        <Button className="w-full" onClick={next}>
          Looks good
        </Button>
      </div>
    </div>
  );
}
