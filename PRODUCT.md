# Product

## Register

product

## Platform

web

## Users

Corporate employees at companies offering this as a workplace wellness/social perk. They arrive mid-workday or right at clock-out, verify their identity once (LinkedIn or work email), and are looking for real friends at their company outside of their job function — running partners, board-game nights, photo walks, gym buddies. They already know their coworkers professionally; what's missing is knowing them personally.

## Product Purpose

Turns coworkers into after-work friends by matching people on what they're actually into — sports, fitness, hobbies, creative pursuits — rather than department or title. One-time identity verification unlocks a lightweight interest-selection flow, then surfaces "corporate twins" (highest-affinity matches), existing communities, and upcoming events at the same company. Success looks like someone joining a club, RSVPing to a side quest, or connecting with a twin within their first session.

## Positioning

Matched by what you love, not your job title.

## Brand Personality

Warm, human, and quietly confident — the mood of golden hour right as the workday ends, not a corporate tool. Confident enough to use a single amber accent sparingly rather than drown the UI in color; never precious or twee about it. Copy is conversational and direct (the interest cards ask questions — "Into sports?" — rather than listing category nouns), never HR-brochure or gamified-corporate in tone.

## Anti-references

Generic SaaS-cream dashboards (warm-neutral near-white backgrounds, hero-metric templates, gradient-text headlines). LinkedIn's own corporate-blue enterprise feel — this should read as the opposite of "yet another work tool." Glassmorphism used decoratively. Overly playful gamified-corporate-wellness aesthetics (badges, confetti, mascots) — the warmth comes from tone and light, not decoration.

## Design Principles

- Never gate the whole app's visibility behind a JS animation state machine — a stuck transition should never be able to strand the user; only self-contained components may own complex interruptible motion.
- The amber accent marks a moment (verification, a highlight, a signature data-viz motif), never a call to action — primary CTAs are always solid ink pills, so "the thing to tap" is never ambiguous.
- Copy addresses the person, not the system: questions over checklist nouns, plain language over corporate/HR phrasing.
- Every screen in the onboarding flow should feel like the lightest possible version of itself — cut steps and actions rather than add affordances, even when a more "complete" interaction pattern is tempting to build.
- Identity verification is a means, not a feature: LinkedIn/work-email login exists only to unlock a review step people actually care about (their own profile), never to be shown off as a capability.

## Accessibility & Inclusion

Standard WCAG AA. Reduced motion is treated as a first-class path, not a fallback: every animated component (flip cards, swipe decks, transitions) checks `prefers-reduced-motion` and substitutes a plain crossfade or instant state change rather than skipping the interaction.
