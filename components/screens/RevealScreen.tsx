"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import { TAXONOMY } from "@/lib/data/taxonomy";
import { categoryArt, categoryRingColor } from "@/lib/data/categoryArt";
import { spring, reducedFade } from "@/lib/motion";
import { useCountUp } from "@/lib/hooks/useCountUp";
import { loveCount } from "@/lib/socialProof";
import { Button } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { SegmentedRing } from "@/components/SegmentedRing";
import type { CategoryDef } from "@/lib/types";

const STAGGER = 0.16; // seconds between each card's arrival
const MAX_VISIBLE_CARDS = 6; // cap the physical pile; the count stays accurate

/**
 * Reveal — the payoff right after Interests (no swipe deck in between
 * anymore). Every category the user picked flies up from off-screen bottom
 * and lands in a fanned stack at the centre, one at a time, then the count +
 * overview + "Get Started" settle in beneath it. Same art per category as
 * the Interests deck (see lib/data/categoryArt) so this reads as a recap of
 * what was just picked, not a new illustration of it.
 */
export default function RevealScreen() {
  const { state, arrive } = useOnboarding();
  const reduce = useReducedMotion();

  const picked = state.selectedCategories
    .map((id) => TAXONOMY.find((c) => c.id === id))
    .filter((c): c is CategoryDef => !!c);
  const visible = picked.slice(0, MAX_VISIBLE_CARDS);
  const count = useCountUp(picked.length, { delay: reduce ? 0 : visible.length * STAGGER + 0.15 });

  const [showSummary, setShowSummary] = useState(reduce || picked.length === 0);

  useEffect(() => {
    if (reduce || picked.length === 0) return;
    const t = setTimeout(
      () => setShowSummary(true),
      visible.length * STAGGER * 1000 + 500
    );
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <div className="app-frame px-6">
      <motion.div
        className="pt-2 text-center"
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduce ? reducedFade : spring.screen}
      >
        <p className="text-sm text-ink-soft">
          Your workplace,{" "}
          <span className="italic font-semibold text-[color:var(--primary-strong)]">
            decoded.
          </span>
        </p>
      </motion.div>

      <div className="relative flex flex-1 items-end justify-center pb-2">
        {visible.length > 0 ? (
          <div className="relative h-[190px] w-[132px]">
            {visible.map((category, i) => (
              <StackCard key={category.id} category={category} index={i} reduce={!!reduce} />
            ))}
          </div>
        ) : (
          <div className="pb-6 text-center text-sm text-ink-soft">
            No picks yet — you can always update your interests later.
          </div>
        )}
      </div>

      {picked.length > 0 && (
        <motion.div
          className="flex flex-wrap justify-center gap-2 pb-2"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={showSummary ? { opacity: 1 } : {}}
          transition={reduce ? reducedFade : spring.screen}
        >
          {visible.slice(0, 2).map((category) => (
            <CategoryChip
              key={category.id}
              category={category}
              index={TAXONOMY.indexOf(category)}
            />
          ))}
        </motion.div>
      )}

      <motion.div
        className="flex flex-col items-center pb-2 text-center"
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={showSummary ? { opacity: 1, y: 0 } : {}}
        transition={reduce ? reducedFade : spring.screen}
      >
        {picked.length > 0 && (
          <div>
            {showSummary ? (
              <SegmentedRing
                segments={visible.map((c) => ({
                  color: categoryRingColor(TAXONOMY.indexOf(c)),
                }))}
                size={108}
                strokeWidth={7}
              >
                <span className="tnum text-[36px] font-semibold leading-none text-ink">
                  {count}
                </span>
              </SegmentedRing>
            ) : (
              <div style={{ width: 108, height: 108 }} />
            )}
          </div>
        )}
        <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-widest text-ink-soft">
          {picked.length > 0
            ? `interest${picked.length === 1 ? "" : "s"} on your profile`
            : "Your interests"}
        </p>
      </motion.div>

      <motion.div
        className="pb-8 pt-1"
        initial={reduce ? { opacity: 1 } : { opacity: 0 }}
        animate={showSummary ? { opacity: 1 } : {}}
        transition={reduce ? reducedFade : { ...spring.screen, delay: 0.1 }}
      >
        <Button
          className="w-full"
          onClick={(e) => {
            const container = (e.currentTarget as HTMLElement).closest(
              ".device-screen"
            );
            const cr = container?.getBoundingClientRect();
            arrive({
              x: e.clientX - (cr?.left ?? 0),
              y: e.clientY - (cr?.top ?? 0),
            });
          }}
        >
          Get Started
        </Button>
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------

/** A colored pill naming one picked category with a mock "N others too"
 *  count — the same social-proof number the matchup deck already shows,
 *  just recapped here as a badge instead of a card footer. */
function CategoryChip({ category, index }: { category: CategoryDef; index: number }) {
  const color = categoryRingColor(index);
  const count = loveCount(category.id);

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold"
      style={{ background: `${color}1a`, color }}
    >
      <Icon name={category.icon} size={14} />
      {count} others into {category.label}
    </span>
  );
}

function StackCard({
  category,
  index,
  reduce,
}: {
  category: CategoryDef;
  index: number;
  reduce: boolean;
}) {
  const sign = index % 2 === 0 ? 1 : -1;
  const rotate = sign * (5 + ((index * 5) % 9));
  const x = sign * index * 3;
  const y = -index * 5;

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden rounded-2xl"
      style={{ zIndex: index, boxShadow: "var(--shadow-3)" }}
      initial={reduce ? { opacity: 1, x, y, rotate } : { y: 260, opacity: 0, scale: 0.86, rotate: 0 }}
      animate={{ y, x, opacity: 1, scale: 1, rotate }}
      transition={
        reduce ? reducedFade : { ...spring.card, delay: index * STAGGER }
      }
    >
      <div
        className="absolute inset-0"
        style={{ background: categoryArt(TAXONOMY.indexOf(category)) }}
      />
      <Icon
        name={category.icon}
        size={90}
        strokeWidth={1}
        className="pointer-events-none absolute -right-3 top-2 text-white opacity-20"
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to top, rgba(30,18,10,0.65) 0%, rgba(30,18,10,0) 50%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 p-3">
        <p className="text-[13px] font-semibold leading-tight text-white drop-shadow">
          {category.label}
        </p>
      </div>
    </motion.div>
  );
}
