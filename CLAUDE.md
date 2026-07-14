# Clocked Out — Handoff

A corporate wellness / social-connection onboarding flow: "matched by what you love, not your job title." Employees verify their identity once, pick what they're into, get assigned a persona, and land on a home feed of "corporate twins," communities, and events at their company.

This file is read automatically by Claude Code at the start of every session in this repo. If you're a human, read it once; if you're an AI picking up this project, treat everything below as load-bearing context, not background color.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — run this after any nontrivial change
npx tsc --noEmit # typecheck only, faster than a full build
```

Node 18+ / npm. No environment variables, no API keys, no backend — everything is mock data in `lib/data/`. Nothing to configure before `npm install && npm run dev` works.

**No git history yet.** This project has never been initialized as a git repo. Before you start making changes, run `git init`, add the `.gitignore` (already in the repo), and make an initial commit — you want a clean baseline to diff against. Don't skip this; without it there's no way to undo a bad edit.

## ⚠️ The #1 thing that will confuse you: stale dev-server chunks

After enough hot-reloads in a single `next dev` session (heavy HMR churn — many rapid file edits), the dev server starts 404ing its own JS chunks (`main-app.js`, `app-pages-internals.js`, `webpack.js`). The symptom is a blank white/black screen, or the UI rendering with no styles, or content silently failing to update. **This is not a code bug** — it's happened dozens of times during development and is 100% reproducible after a long edit session.

**The only fix:** stop the dev server and start it again fresh. Do NOT delete `.next` while the server is running — that makes it worse. If you're using the Claude Code browser-preview tooling, this is `preview_stop` then `preview_start`; if you're in a terminal, `Ctrl-C` then `npm run dev` again. Check `read_network_requests` (or your browser's Network tab) for repeated 404s on those three filenames — that's the tell.

A second, unrelated quirk you may hit in automated/scripted browser testing: a single synthetic `.click()` on a button occasionally cascades through more than one screen transition (lands two or three screens further than expected). It's a testing-tool artifact, not app behavior — verify actual state with a text/DOM query, not just by counting clicks.

## Stack

- Next.js 15.1.6 (App Router), React 19, TypeScript
- Tailwind CSS v3 — but almost no raw Tailwind colors are used; everything routes through CSS custom properties (see below)
- Framer Motion ^12 (`framer-motion`) — the only animation library; don't reach for CSS `@keyframes` for anything interruptible/gesture-driven, but note the one deliberate exception below
- `lucide-react` for icons, via a curated whitelist (`components/Icon.tsx`) — never import a Lucide icon directly elsewhere
- No backend, no database, no auth — this is a fully client-side onboarding-flow prototype. All "data" (personas, communities, events, corporate twins) is static mock data in `lib/data/`

## Project structure

```
app/
  globals.css       — the entire design-token layer (CSS custom properties) + keyframes + utility classes
  layout.tsx         — font loading (next/font: Bricolage Grotesque + Hanken Grotesk)
  page.tsx           — mounts <OnboardingFlow />, nothing else

components/
  OnboardingFlow.tsx  — the screen router: switches on state.screen, renders the matching screen component
  DeviceFrame.tsx     — the desktop phone-chrome presentation (bezel/notch); real phones get edge-to-edge via a media query
  ui.tsx              — Button / Chip / Card primitives, all screens build on these
  Icon.tsx            — curated icon whitelist (add/remove entries as consumers change, never import lucide-react directly elsewhere)
  Avatar.tsx          — PersonaAvatar (seeded color) / Avatar (profile)
  Atmosphere.tsx, PersonaAtmosphere.tsx — full-screen ambient background washes (Splash uses the former; the persona reveal uses the latter, tinted per-persona)
  PersonaCard.tsx     — the persona reveal's content (NOT a boxed card — see "Persona reveal" below)
  StoryViewer.tsx      — Instagram-style story overlay (Summary screen's Corporate Twins)
  ArrivalOverlay.tsx  — the color-bloom transition that plays when Reveal → Summary fires
  screens/            — one file per onboarding step (see flow below)
  home/HomeScreen.tsx — the actual post-onboarding app screen (feed, twins, communities) — also the backdrop for Walkthrough's coach-mark tour

context/
  OnboardingContext.tsx — single source of truth: the reducer + computeNext() screen-order logic. If you're adding/removing a screen, this is the file to touch, along with lib/types.ts's ScreenId union and lib/flow.ts's SCREEN_ORDER array.

lib/
  types.ts            — all shared TS interfaces/types, including ScreenId (the flow's screen enum)
  flow.ts              — SCREEN_ORDER (full sequence) + PROGRESS_STEPS (which screens show progress dots — payoff/splash screens don't)
  motion.ts             — the ONLY place spring/easing presets are defined (spring.tap, spring.card, spring.screen, spring.hero, spring.pop, spring.ambient, reducedFade, easeOut, breathe). Reach for these; don't invent ad-hoc transitions.
  socialProof.ts        — shared deterministic mock-count helper (loveCount) used by both Interests and Reveal
  shuffle.ts             — Fisher-Yates, used to randomize the Interests matchup pairs
  hooks/useCountUp.ts    — count-up number animation hook
  data/
    taxonomy.ts          — the interest category tree (Appendix-A style: parent categories + subcategories), plus categoriesToBucketScores() which maps picks → the 4 persona buckets
    personas.ts           — the 4 personas (Trailblazer/Deep Diver/Storyteller/Wanderer), assignPersona(), signalsAnalyzed()
    categoryArt.ts         — the 6-color warm gradient palette every category card cycles through — this is the ONE approved palette; persona.glow (see below) reuses 4 of these 6 colors rather than inventing new hues
    content.ts             — Summary screen's mock data: SUMMARY_TWINS, SUMMARY_COMMUNITIES, SUMMARY_SIDEQUESTS, TRENDING_AT_WORK, MOCK_PROFILE, SPLASH_ICON_PAIRS, LOGIN_STEPS
    stories.ts              — TWIN_STORIES: the story-slide content behind each Corporate Twin's story ring
    devices.ts, walkthrough.ts — device-connect options; the 9-step Walkthrough coach-mark script
```

## The onboarding flow (state machine)

Single source of truth: `context/OnboardingContext.tsx`'s `computeNext()`. Current order:

```
intro → splash → login →(if LinkedIn)→ profile → interests → persona
  →(if a physically-active category was picked)→ devices → reveal
  → summary → walkthrough → home (terminal)
```

- `next()` is guarded against double-fire (a stray duplicate click can't fast-forward through two screens) via a ref that resets when `state.screen` actually changes.
- `arrive(origin)` is a special version of `next()` used by Reveal → Summary: it triggers the color-bloom `ArrivalOverlay` transition and swaps the screen mid-bloom (~380ms in) so the cut always happens under full opaque cover.
- **`home` is the terminal screen** and renders the real `HomeScreen` directly — there used to be a `firstaction` screen after Walkthrough that re-asked the user to pick from Twins/Community/SideQuest/Challenge (a near-exact duplicate of what Summary just showed) and whose CTA didn't even navigate anywhere. It was removed entirely. If you're tempted to add a "one more choice" screen between Walkthrough and Home, don't — that's the mistake that was just undone.
- `PROGRESS_STEPS` (lib/flow.ts) deliberately excludes payoff/splash screens (persona, reveal, walkthrough, home) — the progress dots only track the "form-like" steps (login, profile, interests, devices, summary).

## Design system — "Golden Hour, Inverted"

Full rationale in **DESIGN.md**; product brief in **PRODUCT.md**. Read those before making visual changes — don't rediscover the rules by trial and error, they're already written down. Short version:

- Everything routes through CSS custom properties in `app/globals.css`'s `:root` block (`--bg`, `--ink`, `--sun`, `--amber`, `--primary-strong`, etc.), consumed either directly (`var(--x)`) or via `tailwind.config.ts`'s color mapping. **Never hardcode a hex color in a component** — add a token if one doesn't exist.
- **One Accent Rule:** the single amber/orange accent (`--sun` / `--accent`) marks a moment (verified checks, highlights, the one signature data-viz motif) — it is *never* a CTA fill. Primary buttons are always solid ink-on-paper pills.
- Flat cards by default: solid fill + hairline border + a whisper of shadow. No neomorphic/embossed layering. Real `backdrop-filter` glass is reserved for functional floating chrome (nav, tooltips, sheets) and never stacked.
- `.pressable` (CSS) / `whileTap={{scale: 0.97}}` (Framer) is the one universal press-feedback signature — every tappable element uses it.
- Every animated component branches on `useReducedMotion()` and substitutes a flat crossfade — this is checked, not assumed; grep for `reducedFade` to see the pattern.
- **The one deliberate CSS-over-Framer exception:** `OnboardingFlow.tsx`'s top-level `Stage` component uses a plain CSS keyframe (`.animate-fade-up`, key-remount on `state.screen`) instead of a Framer `AnimatePresence`. A prior `AnimatePresence` here occasionally got stuck holding an exit state, blanking the whole app — a CSS keyframe triggered by React's remount can't get stuck the same way. Don't "fix" this back to AnimatePresence; it was deliberately downgraded for reliability. Individual screens/components are free to use `AnimatePresence` internally (and do).

## Non-obvious recent decisions (read before touching these files)

- **`components/PersonaCard.tsx` is not a card.** It used to render inside a bordered/shadowed box; it now renders as a full-screen content flow with no background container at all, meant to sit directly on top of `PersonaAtmosphere`'s ambient wash — the same pattern Intro/Splash use. If you see "card" in the filename and assume it should have a border/shadow/padding box, you'll be undoing an intentional decision.
- **Personas are color-themed.** Each of the 4 `PersonaDef` entries in `lib/data/personas.ts` carries a `glow` hex — reused from the existing `categoryArt.ts` palette, not new hues — and that color threads through the emblem glow, title underline, description emphasis, stat-chip icons/progress bar, and the ambient background (`PersonaAtmosphere`). This is the one screen in the app that spends more than the single "One Accent Rule" color, on purpose, because it's the app's one "who are you" payoff moment.
- **The CTA lives outside `PersonaCard`, not inside it.** `PersonaCard` takes controlled `exiting`/`onExited` props; the caller (`PersonaScreen.tsx`) owns the actual button and the exit trigger. If you add a new full-screen payoff moment, follow this pattern rather than putting the CTA inside the animated content block — it's what let the "card" become borderless in the first place.
- **`.no-scrollbar` includes `overflow-anchor: none`.** Without it, an entrance animation that changes content height above the fold (card stack, staggered reveals) can trigger the browser's scroll anchoring and silently jump a scroll container away from `scrollTop: 0`. If you add a new scrollable onboarding screen and see it mysteriously start scrolled, this is almost certainly why — make sure it uses `.no-scrollbar`.
- **`.device-frame`'s width/height are both `min()` expressions, not independent fixed values.** A previous version had `width: 390px` and `height: 844px` with `max-height: calc(100dvh - 5rem)` — on a short browser window, the height would shrink but the width wouldn't (CSS `aspect-ratio` can't override two explicitly-set dimensions), squishing the phone into the wrong shape and clipping content top/bottom. Both dimensions are now derived from the same `min()` so they always shrink together. Don't reintroduce an independent fixed `width`/`height` pair here.
- **Flex children need `shrink-0` near fixed-content full-screen payoffs.** A card/CTA that's a flex child of a centering column will, by default, shrink below its own content's natural size if the column runs short on space — and if that child has `overflow-hidden`, the shrunk-away content silently clips instead of the column scrolling. This bit `PersonaCard` once already; if you add another full-content flex child near a scroll container, give it `shrink-0`.
- **`SummaryScreen`'s modules each lead with one featured/larger item** (best-match twin, top community, next event), with the rest as compact rows/cards — an intentional asymmetric hierarchy, not a bug where "the rest" look smaller than they should.
- **Story rings only appear on people who have story content** (`TWIN_STORIES` in `lib/data/stories.ts`) — `StoryRing` in `SummaryScreen.tsx` is a plain pass-through (no ring) when a person has none, so don't expect every avatar to always show one if you add a new mock person without also adding their story slides.

## Verification workflow for any UI change

1. `npx tsc --noEmit` — fast typecheck, do this after every edit
2. Start/refresh the dev server preview, walk the actual flow (don't just eyeball a screenshot mid-animation — Framer entrance animations mean a screenshot taken immediately after navigation often catches a transient state; wait ~1–2s or check `get_page_text`/DOM state for the settled content)
3. Check console for errors — a stray error is easy to miss visually
4. `npm run build` before calling anything done — this is the one check that catches type errors real dev-mode HMR can silently paper over
5. If the screen goes blank/unstyled for no code reason, see the stale-chunk section above before assuming you broke something
