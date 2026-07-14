---
name: Clocked Out
description: Connect beyond the cubicle — matched by what you love, not your job title.
colors:
  paper: "#ffffff"
  paper-deep: "#f0efec"
  surface: "#f7f6f4"
  ink: "#16140f"
  ink-soft: "#6f6b63"
  ink-faint: "#bcb8b0"
  sun: "#ff7a33"
  amber: "#ffc98a"
  line: "rgba(20, 18, 14, 0.1)"
  line-soft: "rgba(20, 18, 14, 0.06)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Bricolage Grotesque, Georgia, serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.1em"
rounded:
  sm: "4px"
  card: "24px"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "14px 20px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "14px 20px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    padding: "14px 20px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  card-flat:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
---

# Design System: Clocked Out

## 1. Overview

**Creative North Star: "Golden Hour, Inverted"**

Clocked Out borrows Eight Sleep's black-on-black material discipline — stark contrast, near-zero shadow, hairline borders doing the work embossing used to do — and inverts it into a light mode: paper white instead of true black, near-black ink instead of white. The one place the system breaks its own restraint is the golden-hour amber, appearing exactly where Splash's clock flips from 4:59 to 5:00: the moment work ends and the sun breaks through. That accent is a signal, not a decoration — it marks verification, a highlight, a signature data-viz motif — and it is never spent on a call-to-action fill.

This is a product register, not a brand/marketing one: design serves the onboarding flow, not the other way around. The system explicitly rejects the generic SaaS-cream dashboard (warm-neutral near-white backgrounds, hero-metric templates, gradient-text headlines), LinkedIn's own corporate-blue enterprise feel, decorative glassmorphism, and gamified-corporate-wellness trinkets (badges, confetti, mascots). Warmth comes from tone, light, and restraint — never from ornamentation.

**Key Characteristics:**
- Stark paper/ink contrast as the base, with exactly one sparing accent color
- Flat cards: solid fill + hairline border + a whisper of shadow, no embossing
- Real `backdrop-filter` glass reserved for functional floating chrome only, never stacked
- Primary CTAs are always solid ink pills — the accent color never fills a button
- Every animated interaction respects `prefers-reduced-motion` with a crossfade fallback

## 2. Colors

A near-monochrome paper/ink system with a single warm accent spent like currency, not paint.

### Primary
- **Sun Orange** (#ff7a33): The one accent — verification checkmarks, small stat highlights, the signature ring/dial data-viz motif, focus rings. Never used as a button fill.

### Secondary
- **Amber Wash** (#ffc98a): Lighter companion to Sun Orange, reserved for card "photography" gradients (category art, profile hero) — the one place saturated color is allowed to spread across a surface, the app's equivalent of Eight Sleep's product renders.

### Neutral
- **Paper** (#ffffff): The stark white base — direct inversion of Eight Sleep's true black. Primary background.
- **Paper Deep** (#f0efec): One step darker than paper — reduced-transparency glass fallback, secondary surface.
- **Flat Surface** (#f7f6f4): The default flat-card fill, one step off paper.
- **Ink** (#16140f): Near-black, barely warm — maximum-contrast text and primary CTA fill.
- **Ink Soft** (#6f6b63): Secondary text. Deliberately darkened from an earlier value that measured 3.5–3.8:1 against paper (failed WCAG AA); this measures ~5:1.
- **Ink Faint** (#bcb8b0): Disabled and placeholder text only.
- **Hairline** (rgba(20,18,14,0.1)): Card and divider borders — carries most of the elevation signal in place of shadow.

### Named Rules
**The One Accent Rule.** Sun Orange is the only saturated color allowed on chrome or UI elements, and it marks a moment (verified, highlighted, selected) — it never fills a primary button. Primary CTAs are always solid ink-on-paper.

**The Photography-Only Saturation Rule.** Amber Wash and the `sun-grad` gradient are permitted to cover a large surface only inside card "photography" (category art, profile hero) — never on chrome, navigation, or buttons.

## 3. Typography

**Display Font:** Bricolage Grotesque (with Georgia, serif fallback)
**Body Font:** Hanken Grotesk (with ui-sans-serif, system-ui fallback)

**Character:** A modern grotesque with real character in its numeral geometry (the 4:59→5:00 clock, match percentages, reveal stats) paired with a quiet, high-legibility workhorse for reading at small sizes — deliberately not a serif-on-cream pairing, to avoid the generic editorial-AI default.

### Hierarchy
- **Display** (600, 26px, line-height 1, letter-spacing -0.01em): Screen-level headlines, tabular numerals for clocks and percentages.
- **Headline** (700, 24px, line-height 1.15): Section-level headings (e.g. card front names, "What are you into?").
- **Title** (600, 18px, line-height 1.3): Sub-headings, card titles, list item titles.
- **Body** (400, 15px, line-height 1.5): Primary reading text, descriptions, blurbs.
- **Label** (600, 11px, letter-spacing 0.1em, uppercase): Eyebrow section headers, form field labels — matches Eight Sleep's "TEMPERATURE" / "BIOMETRICS" capsule style.

### Named Rules
**The Tabular Numeral Rule.** Anywhere a number changes in place (clock face, match %, progress), it uses the display font's tabular numerals (`.tnum`) so digits don't shift width mid-animation.

## 4. Elevation

Flat by default. Cards are a solid surface fill, a hairline border, and at most a whisper of shadow — hairline borders carry most of the elevation signal that shadows used to carry, because white-on-white needs a little more help than Eight Sleep's white-on-black to read as elevated, but shadow stays restrained rather than doing the heavy lifting. Real `backdrop-filter` glass exists as a separate, deliberately rare vocabulary reserved for functional floating chrome that sits over changing content (top nav, walkthrough tooltip, sheets) — never decorative, and never two glass layers stacked on each other.

### Shadow Vocabulary
- **shadow-1** (`0 1px 1px rgba(20,18,14,0.03)`): Default flat-card resting shadow (`.pane-1`).
- **shadow-2** (`0 1px 3px rgba(20,18,14,0.05), 0 1px 1px rgba(20,18,14,0.03)`): Slightly raised elements — floating action buttons, secondary buttons (`.pane-2`).
- **shadow-3** (`0 12px 28px -14px rgba(20,18,14,0.22), 0 2px 6px rgba(20,18,14,0.06)`): The most elevated tier — hero cards, the profile flip-card, modal-like surfaces (`.pane-3`).

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest; hairline borders, not shadow, carry the primary depth signal. Shadow is a whisper, never a spotlight.

**The No-Stacked-Glass Rule.** `backdrop-filter` glass is reserved for functional floating chrome only, and never stacked on another glass layer — compositing multiple blurs breaks legibility and performance alike.

## 5. Components

Confident and unadorned: no gradients, no gloss, no decorative flourish on interactive elements. The confidence comes from restraint and one consistent press-feedback language (`scale(0.97)` on every pressable), not ornamentation.

### Buttons
- **Shape:** Full pill (`border-radius: 9999px`).
- **Primary:** Solid ink fill (#16140f), white text — the direct light-mode inversion of Eight Sleep's white-on-black "Continue" pill. No gradient, no gloss.
- **Secondary:** Flat surface fill (`.pane-1`, #f7f6f4) with ink text and a hairline border.
- **Ghost:** Transparent, ink-soft text, darkens to ink on hover.
- **Press feedback:** every button scales to 0.97 on tap/press (`whileTap` in Framer Motion, or the `.pressable` CSS utility for non-Motion elements) — the one universal interaction signature in the app.

### Chips
- **Style:** Flat surface fill (`.pane-1`), ink-soft text, full pill radius, small padding (4px 10px).
- **State:** Used for tags on cluster/activity cards; no distinct selected-state styling beyond context (chips are informational, not toggleable, in current usage).

### Cards / Containers
- **Corner Style:** 24px radius (`rounded-card`) for large cards; full pill for chips/buttons.
- **Background:** Flat surface (#f7f6f4) for standard cards; pure paper (#ffffff) for the profile flip-card faces; `sun-grad` gradient reserved for category/cluster "photography" art.
- **Shadow Strategy:** See Elevation — `.pane-1/2/3` for flat cards, `.glass-1/2/3` only for functional floating chrome.
- **Border:** 1px hairline (`rgba(20,18,14,0.1)` or the softer `0.06` variant) on every flat card.
- **Internal Padding:** Follows the spacing scale — 16–24px typical card padding.

### Inputs / Fields
- **Style:** Borderless, transparent background, ink text — editable fields (e.g. the profile card's back-face fields) render as plain text until tapped, then become an underlying `<input>`/`<textarea>` with no visible chrome change beyond a focus outline.
- **Focus:** 2px solid Sun Orange outline with 2px offset and 4px corner radius (`:focus-visible`), consistent across every focusable element in the app.

### Navigation
- **Style:** A fixed 6-dot progress indicator (`Progress` component) rather than a persistent nav bar — active dot widens to 24px and fills ink, future dots stay hairline-outlined, past dots fill `ink-faint`. No top/bottom chrome nav during onboarding; the flow is linear and full-screen.

### Signature Component: Profile Flip-Card
A collectible-card-style profile review: a warm gradient hero (amber-to-sun) holding an organic-blob avatar, curving into a white panel with name/title/company, with a floating ink edit button at the seam. Swiping the card (drag gesture, threshold 80px or 500px/s velocity) or tapping the pencil flips it 180° in 3D (`perspective: 1400`, spring transition) to reveal editable fields on the back. Reduced motion drops the 3D rotation for a plain crossfade.

### Signature Component: Category Swipe Deck
A single-card swipe stack (`StackedCards`) presenting one category at a time as a full-bleed gradient "photography" card with a large watermark icon, a conversational prompt ("Into sports?"), and the category name/blurb. Swipe right to select, left to pass (110px commit threshold), with redundant Pass/Select buttons below for accessibility, plus a "Skip for now" escape hatch.

## 6. Do's and Don'ts

### Do:
- **Do** use exactly one accent color (Sun Orange, #ff7a33) across the entire UI, spent only on moments — verification, highlights, focus rings, the data-viz ring motif — never as a button fill.
- **Do** keep primary CTAs as solid ink pills (#16140f, white text) — the light-mode inversion of Eight Sleep's white-on-black "Continue" pill.
- **Do** use flat cards (solid fill + 1px hairline border + whisper shadow) as the default surface for lists, chips, inputs, and stacked-card peeks.
- **Do** reserve real `backdrop-filter` glass for functional floating chrome only (nav, tooltips, sheets) and never stack two glass layers.
- **Do** apply `scale(0.97)` press feedback to every pressable element.
- **Do** provide a `prefers-reduced-motion` crossfade or instant-state alternative for every animated interaction — flip cards, swipe decks, and screen transitions all branch on `useReducedMotion()`.
- **Do** use CSS key-remount (`animate-fade-up`) rather than a JS `AnimatePresence` state machine for anything gating the whole app's visibility, since a stuck mid-transition here strands the user; self-contained components (a single card's own flip) may safely own their own Framer Motion `AnimatePresence`.

### Don't:
- **Don't** build a generic SaaS-cream dashboard — warm-neutral near-white backgrounds, hero-metric templates (big number + small label + gradient accent), or gradient-text headlines.
- **Don't** reach for LinkedIn's own corporate-blue enterprise look — this product is explicitly the opposite of "another work tool."
- **Don't** use glassmorphism decoratively, or stack more than one `backdrop-filter` layer.
- **Don't** add gamified-corporate-wellness ornamentation — badges, confetti, mascots. Warmth comes from tone and light, not decoration.
- **Don't** fill a button, nav bar, or large chrome surface with Sun Orange or the `sun-grad` gradient — that gradient is reserved for card "photography" art only.
- **Don't** emboss cards with stacked inset highlight/shadow tricks — the flat-card system uses a hairline border plus at most a whisper of shadow, never neomorphic layering.
- **Don't** write checklist-style category labels as the primary copy — interest cards ask a question ("Into sports?") before stating the category name, matching the conversational, non-HR-brochure voice.
