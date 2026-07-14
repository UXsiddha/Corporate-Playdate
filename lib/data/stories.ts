import type { IconName } from "@/components/Icon";

export interface StorySlide {
  caption: string;
  icon: IconName;
}

/** A short activity recap per Corporate Twin — tapping their story ring on
 *  Summary opens these as an Instagram-style story, keyed by name so it
 *  stays paired with SUMMARY_TWINS without duplicating the person data. */
export const TWIN_STORIES: Record<string, StorySlide[]> = {
  "Meera K.": [
    { caption: "Just wrapped a design crit — three prototypes down.", icon: "palette" },
    { caption: "Playing badminton after work with the Smash Squad.", icon: "feather" },
  ],
  "Devon R.": [
    { caption: "Logged 8km with the Run Club before standup.", icon: "footprints" },
    { caption: "Weekend ride to the reservoir and back.", icon: "bike" },
  ],
  "Sana P.": [
    { caption: "New to Bengaluru — exploring Indiranagar this week.", icon: "compass" },
    { caption: "Golden hour shots from the After Hours Photo Walk.", icon: "camera" },
  ],
};
