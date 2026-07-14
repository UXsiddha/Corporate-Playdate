"use client";

import { useMemo, useState } from "react";
import { useOnboarding } from "@/context/OnboardingContext";
import { assignPersona } from "@/lib/data/personas";
import { categoriesToBucketScores } from "@/lib/data/taxonomy";
import { PersonaCard, Reveal, ShimmerSweep } from "@/components/PersonaCard";
import { PersonaAtmosphere } from "@/components/PersonaAtmosphere";
import { Button } from "@/components/ui";
import { useReducedMotion } from "framer-motion";

/**
 * Persona — the "who you are, at a glance" payoff between category
 * selection and the rest of the app, staged as its own full-bleed moment
 * rather than a card sitting on a screen: a persona-tinted ambient wash
 * (PersonaAtmosphere) fills the frame, a one-shot light sweep crosses the
 * whole screen once everything has settled, and the CTA is the one grounded
 * element pinned at the bottom — matching the same full-screen language
 * Intro and Splash use elsewhere in this flow. No progress dots here
 * (matches Reveal/Walkthrough) — this is a payoff moment, not a step in a
 * form.
 */
export default function PersonaScreen() {
  const { state, next } = useOnboarding();
  const reduce = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const scores = useMemo(
    () => categoriesToBucketScores(state.selectedCategories),
    [state.selectedCategories]
  );
  const persona = useMemo(() => assignPersona(scores), [scores]);
  const matchScore = scores[persona.id];

  return (
    <div className="app-frame px-6">
      <PersonaAtmosphere color={persona.glow} />
      <ShimmerSweep delay={1.1} reduce={reduce} className="z-0" />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar">
        <PersonaCard
          persona={persona}
          matchValue={matchScore}
          exiting={exiting}
          onExited={next}
          className="w-full"
        />
      </div>
      <Reveal delay={0.87} reduce={reduce} className="relative z-10 w-full shrink-0 pb-8 pt-2">
        <Button
          className="w-full"
          disabled={exiting}
          onClick={() => setExiting(true)}
        >
          That&rsquo;s so me →
        </Button>
      </Reveal>
    </div>
  );
}
