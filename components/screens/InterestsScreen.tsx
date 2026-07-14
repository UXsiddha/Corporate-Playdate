"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import { TAXONOMY } from "@/lib/data/taxonomy";
import { categoryArt } from "@/lib/data/categoryArt";
import { spring, reducedFade } from "@/lib/motion";
import { shuffle } from "@/lib/shuffle";
import { SUMMARY_TWINS } from "@/lib/data/content";
import { loveCount } from "@/lib/socialProof";
import { Button } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { PersonaAvatar } from "@/components/Avatar";
import Progress from "@/components/Progress";
import type { CategoryDef } from "@/lib/types";

type Phase = "categories" | "subcategories";

/** Rotating "vibe" framings — one per question, cycling if there are more
 *  pairs than lines. Each pairs a moment with the word bolded in the accent
 *  color, the one deliberate accent moment on this screen. */
const VIBES: { moment: string; verb: string }[] = [
  { moment: "It's Friday, 7 PM…", verb: "energizes" },
  { moment: "Sunday morning, wide open…", verb: "recharges" },
  { moment: "Long day, still buzzing…", verb: "excites" },
  { moment: "A free evening, no plans…", verb: "calls to" },
  { moment: "Need to switch off…", verb: "settles" },
  { moment: "Feeling social tonight…", verb: "pulls" },
];

/** Two distinct mock "twins" as social proof, seeded by category id so the
 *  same pair of faces shows up for a category every time. */
function loveFaces(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  const a = hash % SUMMARY_TWINS.length;
  const b = (hash + 1) % SUMMARY_TWINS.length;
  return [SUMMARY_TWINS[a], SUMMARY_TWINS[b]];
}

/**
 * Interests — direct, explicit selection (no silent scoring). Phase 1: a
 * "would you rather" matchup — the taxonomy is shuffled into pairs and each
 * question pits two categories against each other (tap the one you want, or
 * "I'm neutral" to skip both). Phase 2: for each selected category that
 * carries subcategories, a chip multi-select screen, one scrollable page.
 * Flat categories (no subcategories) need no further screen — the category
 * pick itself is the interest.
 */
export default function InterestsScreen() {
  const { dispatch, next } = useOnboarding();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("categories");
  const [picked, setPicked] = useState<string[]>([]);
  const [pairIndex, setPairIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const finishedRef = useRef(false);

  const pairs = useMemo(() => {
    const shuffled = shuffle(TAXONOMY);
    const out: [CategoryDef, CategoryDef][] = [];
    for (let i = 0; i + 1 < shuffled.length; i += 2) {
      out.push([shuffled[i], shuffled[i + 1]]);
    }
    return out;
  }, []);

  function finishCategories(ids: string[]) {
    // Guard against this firing more than once for the same category pass
    // (e.g. a duplicate event) — it would otherwise re-enter and could
    // fast-forward the flow.
    if (finishedRef.current) return;
    finishedRef.current = true;
    dispatch({ type: "SET_CATEGORIES", ids });
    const hasQueue = ids.some((id) => {
      const c = TAXONOMY.find((t) => t.id === id);
      return c?.hasSubcategories;
    });
    if (hasQueue) setPhase("subcategories");
    else next();
  }

  function choose(categoryId: string | null) {
    const nextPicked = categoryId ? [...picked, categoryId] : picked;
    if (categoryId) setPicked(nextPicked);
    const nextIndex = pairIndex + 1;
    if (nextIndex >= pairs.length) finishCategories(nextPicked);
    else setPairIndex(nextIndex);
  }

  // Tapping a card holds a brief "selected" moment (the card grows and glows,
  // its rival dims) before advancing — real feedback, not an instant cut.
  function pick(categoryId: string) {
    if (selectedId) return;
    setSelectedId(categoryId);
    setTimeout(() => {
      setSelectedId(null);
      choose(categoryId);
    }, reduce ? 140 : 320);
  }

  function neutral() {
    if (selectedId) return;
    choose(null);
  }

  if (phase === "subcategories") {
    return <SubcategoryQueue categoryIds={picked} onDone={next} />;
  }

  const [optionA, optionB] = pairs[pairIndex];
  const vibe = VIBES[pairIndex % VIBES.length];

  return (
    <div className="app-frame px-6">
      <Progress screen="interests" />

      <header className="pb-2 text-center">
        <p className="font-display text-lg font-bold leading-snug text-ink">
          {vibe.moment}
        </p>
        <p className="mt-0.5 text-sm italic text-ink-soft">
          No right or wrong answers, just vibes. Tell us what{" "}
          <span className="font-semibold not-italic text-[color:var(--accent)]">
            {vibe.verb}
          </span>{" "}
          you.
        </p>
      </header>

      <div className="flex items-center justify-center gap-1.5">
        {pairs.map((_, i) => (
          <span
            key={i}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === pairIndex ? 22 : 8,
              background: i <= pairIndex ? "var(--primary-strong)" : "var(--surface-2)",
            }}
          />
        ))}
      </div>
      <p className="tnum pb-1.5 text-center text-xs text-ink-soft">
        Question {pairIndex + 1} of {pairs.length}
      </p>

      <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={pairIndex}
            className="relative flex flex-col items-center gap-3 pb-2"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={reduce ? reducedFade : spring.screen}
          >
            <MatchupOption
              category={optionA}
              index={pairIndex * 2}
              tiltClass={reduce ? "" : "-rotate-2 -translate-x-2"}
              status={!selectedId ? "idle" : selectedId === optionA.id ? "selected" : "dimmed"}
              onPick={() => pick(optionA.id)}
            />
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 z-30 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-bold uppercase tracking-widest text-[color:var(--on-primary)]"
              style={{
                background: "var(--primary-strong)",
                boxShadow:
                  "var(--shadow-2), 0 0 0 5px var(--bg), 0 0 24px 2px rgba(255,122,51,0.28)",
              }}
            >
              Or
            </span>
            <MatchupOption
              category={optionB}
              index={pairIndex * 2 + 1}
              tiltClass={reduce ? "" : "rotate-2 translate-x-2"}
              status={!selectedId ? "idle" : selectedId === optionB.id ? "selected" : "dimmed"}
              onPick={() => pick(optionB.id)}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pt-3">
        <p className="flex items-center justify-center gap-1.5 pb-3 text-xs text-ink-soft">
          <Icon name="sparkles" size={13} />
          Help us personalize your matches.
        </p>
        <button
          onClick={neutral}
          className="pressable pane-1 w-full rounded-full py-3.5 text-[15px] font-semibold text-ink-soft"
        >
          I'm neutral →
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// A single matchup option — full-bleed category art (the original swipe
// deck's card language: one image, a bottom scrim, text overlaid on top),
// with a small social-proof row reusing the app's "corporate twins" mocks.
// Each option in a pair is offset by half the art palette (see the +1 index
// passed by the caller) so the two colors are always clearly distinct.
// Tilted a couple degrees off-axis (idle) so the pair reads as a loosely
// fanned deck rather than a plain stack; picking one straightens and grows
// it while its rival dims, before the pair advances.
// ---------------------------------------------------------------------------

function MatchupOption({
  category,
  index,
  tiltClass,
  status,
  onPick,
}: {
  category: CategoryDef;
  index: number;
  tiltClass: string;
  status: "idle" | "selected" | "dimmed";
  onPick: () => void;
}) {
  const love = loveCount(category.id);
  const faces = loveFaces(category.id);

  const statusClass =
    status === "selected"
      ? "z-20 scale-105 rotate-0 translate-x-0 opacity-100"
      : status === "dimmed"
        ? `${tiltClass} scale-95 opacity-40`
        : `${tiltClass} scale-100 opacity-100`;

  return (
    <button
      onClick={onPick}
      disabled={status === "dimmed"}
      className={`pressable relative flex h-40 w-[88%] shrink-0 flex-col justify-end overflow-hidden rounded-card text-left transition-[transform,opacity] duration-300 ease-out ${statusClass}`}
      style={{
        background: categoryArt(index),
        boxShadow:
          status === "selected"
            ? "var(--shadow-3), 0 0 0 3px var(--accent)"
            : "var(--shadow-3)",
      }}
    >
      <Icon
        name={category.icon}
        size={140}
        strokeWidth={1}
        className="pointer-events-none absolute -right-4 top-1 text-white opacity-[0.16]"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(30,18,10,0.65) 0%, rgba(30,18,10,0) 58%)",
        }}
      />

      <div className="relative z-10 flex flex-col gap-0.5 p-4">
        {category.prompt && (
          <p className="text-xs font-medium text-white/75">{category.prompt}</p>
        )}
        <h3 className="text-xl font-bold leading-tight text-white drop-shadow">
          {category.label}
        </h3>
        <p className="line-clamp-2 text-xs text-white/85">{category.blurb}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <div className="flex -space-x-2">
            {faces.map((p) => (
              <PersonaAvatar
                key={p.name}
                initials={p.initials}
                seed={p.name}
                size={20}
                className="ring-2 ring-white/80"
              />
            ))}
          </div>
          <span className="flex items-center gap-1 text-xs font-medium text-white/85">
            <Icon name="heart" size={12} className="text-[color:var(--accent)]" />
            {love} love this
          </span>
        </div>
      </div>
    </button>
  );
}

// ---------------------------------------------------------------------------
// Subcategory refinement — every selected parent category on one scrollable
// page (sections, not a paginated queue), so refining 3 categories is one
// scroll instead of three separate "Next" screens.
// ---------------------------------------------------------------------------

function SubcategoryQueue({
  categoryIds,
  onDone,
}: {
  categoryIds: string[];
  onDone: () => void;
}) {
  const { dispatch } = useOnboarding();
  const queue = useMemo(
    () =>
      categoryIds
        .map((id) => TAXONOMY.find((c) => c.id === id))
        .filter((c): c is CategoryDef => !!c && c.hasSubcategories),
    [categoryIds]
  );
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const doneRef = useRef(false);

  function toggle(categoryId: string, subId: string) {
    setSelected((s) => {
      const current = s[categoryId] ?? [];
      const next = current.includes(subId)
        ? current.filter((id) => id !== subId)
        : [...current, subId];
      return { ...s, [categoryId]: next };
    });
  }

  function finish() {
    if (doneRef.current) return;
    doneRef.current = true;
    queue.forEach((category) => {
      dispatch({
        type: "SET_SUBCATEGORIES",
        categoryId: category.id,
        subIds: selected[category.id] ?? [],
      });
    });
    onDone();
  }

  const anyPicked = Object.values(selected).some((ids) => ids.length > 0);

  return (
    <div className="app-frame px-6">
      <Progress screen="interests" />

      <header className="pb-4">
        <h1 className="text-xl font-medium text-ink">Get specific</h1>
        <p className="text-sm text-ink-soft">
          Pick what you're into — as much or as little as you like.
        </p>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-4">
        {queue.map((category, i) => (
          <section key={category.id} className={i > 0 ? "mt-6" : ""}>
            <div className="mb-2.5 flex items-center gap-2">
              <span className="pane-1 flex h-8 w-8 items-center justify-center rounded-full text-[color:var(--primary)]">
                <Icon name={category.icon} size={16} />
              </span>
              <h2 className="text-[15px] font-semibold text-ink">
                {category.label}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {category.subcategories?.map((sub) => {
                const active = (selected[category.id] ?? []).includes(sub.id);
                return (
                  <button
                    key={sub.id}
                    onClick={() => toggle(category.id, sub.id)}
                    className={`pressable flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "bg-[color:var(--primary-strong)] text-[color:var(--on-primary)]"
                        : "pane-1 text-ink"
                    }`}
                  >
                    <Icon name={sub.icon} size={15} />
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="pb-10 pt-4">
        <Button className="w-full" onClick={finish} disabled={!anyPicked}>
          Continue
        </Button>
      </div>
    </div>
  );
}
