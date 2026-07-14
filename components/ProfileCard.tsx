"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import { reducedFade } from "@/lib/motion";
import { Icon } from "@/components/Icon";
import type { ProfileDraft } from "@/lib/types";

const DRAG_THRESHOLD = 80;
const VELOCITY_THRESHOLD = 500;

/**
 * The profile overview as a flippable card — a big avatar hero on a warm
 * wash, curving into a white panel with Name / Position / Company (the
 * three things that actually matter here), an edit button floating right at
 * that seam. Swipe the card (either direction) or tap "Edit details" to
 * flip it in 3D and edit Position / Company / About inline. Reduced motion
 * drops the drag gesture and the 3D rotate in favor of a plain crossfade.
 */
export function ProfileCard({ profile }: { profile: ProfileDraft }) {
  const { dispatch } = useOnboarding();
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  function patch(field: "title" | "company" | "about", value: string) {
    dispatch({ type: "UPDATE_PROFILE", patch: { [field]: value } });
  }

  function toggleFlip() {
    setFlipped((f) => !f);
  }

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (
      Math.abs(info.offset.x) > DRAG_THRESHOLD ||
      Math.abs(info.velocity.x) > VELOCITY_THRESHOLD
    ) {
      toggleFlip();
    }
  }

  if (reduce) {
    return (
      <div className="relative mx-auto w-full max-w-[300px]" style={{ height: 480 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={flipped ? "back" : "front"}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reducedFade}
          >
            {flipped ? (
              <CardBack profile={profile} onDone={toggleFlip} onPatch={patch} />
            ) : (
              <CardFront profile={profile} onEdit={toggleFlip} reduce />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[300px]"
      style={{ height: 480, perspective: 1400 }}
    >
      <motion.div
        className="relative h-full w-full cursor-grab active:cursor-grabbing"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.7}
        onDragEnd={handleDragEnd}
      >
        <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
          <CardFront profile={profile} onEdit={toggleFlip} reduce={false} />
        </div>
        <div
          className="absolute inset-0"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <CardBack profile={profile} onDone={toggleFlip} onPatch={patch} />
        </div>
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------

function CardFront({
  profile: p,
  onEdit,
  reduce,
}: {
  profile: ProfileDraft;
  onEdit: () => void;
  reduce: boolean;
}) {
  return (
    <div
      className="flex h-full select-none flex-col overflow-hidden rounded-[2rem] border border-[color:var(--line)]"
      style={{ boxShadow: "var(--shadow-2)" }}
    >
      {/* Hero — a big avatar on a warm wash, like a portrait. */}
      <div
        className="relative flex h-[56%] shrink-0 items-center justify-center"
        style={{ background: "linear-gradient(180deg, #ffedd9 0%, #ffcf94 100%)" }}
      >
        {p.verified && (
          <span className="pane-1 absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-[var(--paper)] px-3 py-1.5 text-xs font-semibold text-ink">
            <span className="text-[color:var(--sun)]">
              <Icon name="check" size={12} strokeWidth={3} />
            </span>
            Verified
          </span>
        )}
        <motion.div
          className="relative flex h-[132px] w-[132px] items-center justify-center"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={
            reduce ? undefined : { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <div
            className="absolute inset-0"
            style={{
              borderRadius: "42% 58% 65% 35% / 45% 40% 60% 55%",
              background: "var(--sun-grad)",
              boxShadow: "var(--shadow-3)",
            }}
          />
          <span className="display relative text-[38px] font-semibold text-white">
            {p.initials}
          </span>
        </motion.div>
      </div>

      {/* Panel — rises over the hero's bottom edge, holds the primary info:
          name, position, company. */}
      <div className="relative -mt-7 flex flex-1 flex-col items-center rounded-t-[2rem] bg-[var(--paper)] px-6 pb-5 pt-7 text-center">
        <h1 className="text-2xl font-bold leading-tight text-ink">{p.name}</h1>
        <div className="pane-1 mt-2.5 inline-flex max-w-full items-start gap-1.5 rounded-2xl px-3.5 py-2 text-sm font-medium text-ink">
          <span className="mt-0.5 shrink-0 text-[color:var(--sun)]">
            <Icon name="briefcase" size={14} />
          </span>
          {/* Name/position/company are the primary info here — never
              truncated, even if it wraps to two lines. */}
          <span className="text-left">
            {p.title} · {p.company}
          </span>
        </div>
        <p className="mt-2 text-xs text-ink-soft">
          {p.tenure} · {p.location}
        </p>

        <button
          onClick={onEdit}
          aria-label="Edit details"
          className="pressable bg-ink absolute -top-6 right-5 flex h-11 w-11 items-center justify-center rounded-full text-[color:var(--accent-ink)]"
          style={{ boxShadow: "var(--shadow-2)" }}
        >
          <Icon name="pencil" size={16} />
        </button>

        <p className="mt-auto pt-4 text-[11px] text-ink-soft">
          Swipe or tap the pencil to edit →
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

function CardBack({
  profile: p,
  onDone,
  onPatch,
}: {
  profile: ProfileDraft;
  onDone: () => void;
  onPatch: (field: "title" | "company" | "about", value: string) => void;
}) {
  return (
    <div
      className="flex h-full select-none flex-col rounded-[2rem] border border-[color:var(--line)] bg-[var(--paper)] p-6"
      style={{ boxShadow: "var(--shadow-2)" }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink">Edit your details</h3>
        <button
          onClick={onDone}
          className="pressable bg-ink flex h-8 w-8 items-center justify-center rounded-full text-[color:var(--accent-ink)]"
          aria-label="Done editing"
        >
          <Icon name="check" size={15} strokeWidth={3} />
        </button>
      </div>

      <div className="pane-1 divide-y divide-[color:var(--line)] rounded-card">
        <EditableField
          label="Position"
          value={p.title}
          onCommit={(v) => onPatch("title", v)}
        />
        <EditableField
          label="Company"
          value={p.company}
          onCommit={(v) => onPatch("company", v)}
        />
        <EditableField
          label="About"
          value={p.about}
          onCommit={(v) => onPatch("about", v)}
          multiline
        />
      </div>

      <p className="mt-4 text-xs text-ink-soft">
        Everything else came straight from LinkedIn.
      </p>

      <p className="mt-auto pt-4 text-center text-[11px] text-ink-soft">
        ← Swipe or tap done to flip back
      </p>
    </div>
  );
}

function EditableField({
  label,
  value,
  onCommit,
  multiline = false,
}: {
  label: string;
  value: string;
  onCommit: (value: string) => void;
  multiline?: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function startEdit() {
    setDraft(value);
    setEditing(true);
  }

  function commit() {
    setEditing(false);
    const trimmed = draft.trim();
    if (trimmed && trimmed !== value) onCommit(trimmed);
  }

  return (
    <div className="px-4 py-3">
      <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft">
        {label}
      </span>
      {editing ? (
        multiline ? (
          <textarea
            ref={textareaRef}
            autoFocus
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setDraft(value);
                setEditing(false);
              }
            }}
            className="mt-0.5 block w-full resize-none bg-transparent text-[14px] font-medium text-ink outline-none"
          />
        ) : (
          <input
            ref={inputRef}
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit();
              if (e.key === "Escape") {
                setDraft(value);
                setEditing(false);
              }
            }}
            className="mt-0.5 block w-full bg-transparent text-[14px] font-medium text-ink outline-none"
          />
        )
      ) : (
        <button
          onClick={startEdit}
          className={`pressable mt-0.5 flex w-full items-start gap-1.5 text-left text-[14px] font-medium text-ink ${
            multiline ? "" : "truncate"
          }`}
        >
          <span className={multiline ? "" : "truncate"}>{value}</span>
          <Icon name="pencil" size={11} className="mt-0.5 shrink-0 text-ink-soft" />
        </button>
      )}
    </div>
  );
}
