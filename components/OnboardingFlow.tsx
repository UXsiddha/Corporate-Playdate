"use client";

import { OnboardingProvider, useOnboarding } from "@/context/OnboardingContext";
import { DeviceFrame } from "@/components/DeviceFrame";
import Atmosphere from "@/components/Atmosphere";
import { ArrivalOverlay } from "@/components/ArrivalOverlay";
import IntroScreen from "@/components/screens/IntroScreen";
import SplashScreen from "@/components/screens/SplashScreen";
import LoginScreen from "@/components/screens/LoginScreen";
import ProfileScreen from "@/components/screens/ProfileScreen";
import InterestsScreen from "@/components/screens/InterestsScreen";
import PersonaScreen from "@/components/screens/PersonaScreen";
import DevicesScreen from "@/components/screens/DevicesScreen";
import RevealScreen from "@/components/screens/RevealScreen";
import SummaryScreen from "@/components/screens/SummaryScreen";
import WalkthroughScreen from "@/components/screens/WalkthroughScreen";
import HomeScreen from "@/components/home/HomeScreen";

function CurrentScreen() {
  const { state } = useOnboarding();
  switch (state.screen) {
    case "intro":
      return <IntroScreen />;
    case "splash":
      return <SplashScreen />;
    case "login":
      return <LoginScreen />;
    case "profile":
      return <ProfileScreen />;
    case "interests":
      return <InterestsScreen />;
    case "persona":
      return <PersonaScreen />;
    case "devices":
      return <DevicesScreen />;
    case "reveal":
      return <RevealScreen />;
    case "summary":
      return <SummaryScreen />;
    case "walkthrough":
      return <WalkthroughScreen />;
    case "home":
      return <HomeScreen />;
  }
}

/**
 * The ambient sun wash is the one place this app spends saturated color —
 * confined to Splash so every other screen reads as the stark flat
 * paper/ink surface the rest of the redesign is built on.
 */
function AmbientAtmosphere() {
  const { state } = useOnboarding();
  if (state.screen !== "splash") return null;
  return <Atmosphere />;
}

/**
 * Deliberately a plain CSS keyframe animation (`.animate-fade-up`,
 * `animation-fill-mode: both`) rather than a framer-motion AnimatePresence +
 * spring here. This is the single highest-blast-radius wrapper in the app —
 * every screen passes through it — and an AnimatePresence `mode="wait"`
 * spring occasionally got stuck holding its exit-animation values (opacity
 * 0), leaving the whole app blank until some unrelated reflow nudged it.
 * A CSS animation triggered by React's key-based remount can't get stuck the
 * same way: there's no JS state machine "waiting" for a spring to settle, and
 * `animation-fill-mode` guarantees the final (opacity: 1) state holds even if
 * the animation itself was throttled by a backgrounded tab.
 */
function Stage() {
  const { state } = useOnboarding();
  return (
    <div key={state.screen} className="absolute inset-0 animate-fade-up">
      <CurrentScreen />
    </div>
  );
}

export default function OnboardingFlow() {
  return (
    <DeviceFrame>
      <OnboardingProvider>
        <AmbientAtmosphere />
        <Stage />
        <ArrivalOverlay />
      </OnboardingProvider>
    </DeviceFrame>
  );
}
