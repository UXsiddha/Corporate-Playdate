"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PersonaAvatar } from "@/components/Avatar";
import { Icon } from "@/components/Icon";
import { reducedFade } from "@/lib/motion";
import type { StorySlide } from "@/lib/data/stories";
import { categoryArt } from "@/lib/data/categoryArt";

const SLIDE_MS = 4000;

export interface StoryPerson {
  name: string;
  initials: string;
  slides: StorySlide[];
}

/**
 * A full-screen, Instagram-style story viewer: one segmented progress bar
 * per slide, auto-advance, tap-left/right to step, swipe down or the close
 * button to dismiss. Walks through `people` in order, each person's own
 * `slides` in order, then closes once the last slide of the last person
 * finishes — the same "one continuous reel" feel as the real thing.
 */
export function StoryViewer({
  people,
  startIndex,
  onClose,
}: {
  people: StoryPerson[];
  startIndex: number;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const [personIndex, setPersonIndex] = useState(startIndex);
  const [slideIndex, setSlideIndex] = useState(0);

  const person = people[personIndex];
  const slide = person?.slides[slideIndex];

  function goNext() {
    if (!person) return;
    if (slideIndex + 1 < person.slides.length) {
      setSlideIndex((i) => i + 1);
    } else if (personIndex + 1 < people.length) {
      setPersonIndex((i) => i + 1);
      setSlideIndex(0);
    } else {
      onClose();
    }
  }

  function goPrev() {
    if (slideIndex > 0) {
      setSlideIndex((i) => i - 1);
    } else if (personIndex > 0) {
      const prevPerson = people[personIndex - 1];
      setPersonIndex((i) => i - 1);
      setSlideIndex(prevPerson.slides.length - 1);
    }
  }

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(goNext, SLIDE_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [personIndex, slideIndex, reduce]);

  if (!person || !slide) return null;

  const artIndex = personIndex * 2 + slideIndex;

  return (
    <motion.div
      className="absolute inset-0 z-[100] flex flex-col overflow-hidden text-white"
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      transition={reduce ? reducedFade : { duration: 0.25, ease: "easeOut" }}
    >
      <div className="absolute inset-0" style={{ background: categoryArt(artIndex) }} />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Tap zones */}
      <button
        aria-label="Previous"
        className="absolute inset-y-0 left-0 z-10 w-[35%]"
        onClick={goPrev}
      />
      <button
        aria-label="Next"
        className="absolute inset-y-0 right-0 z-10 w-[65%]"
        onClick={goNext}
      />

      <div className="relative z-20 flex flex-col gap-2 px-4 pt-4">
        <div className="flex gap-1.5">
          {person.slides.map((_, i) => (
            <div
              key={i}
              className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30"
            >
              {i < slideIndex && <div className="h-full w-full bg-white" />}
              {i === slideIndex && (
                <motion.div
                  key={`${personIndex}-${slideIndex}`}
                  className="h-full bg-white"
                  initial={{ width: reduce ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: reduce ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PersonaAvatar initials={person.initials} seed={person.name} size={32} />
            <span className="text-sm font-semibold drop-shadow">{person.name}</span>
          </div>
          <button
            aria-label="Close"
            className="pressable relative z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/25"
            onClick={onClose}
          >
            <Icon name="check" size={16} className="rotate-45" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${personIndex}-${slideIndex}`}
          className="relative z-20 flex flex-1 flex-col items-center justify-end px-8 pb-16 text-center"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={reduce ? reducedFade : { duration: 0.2, ease: "easeOut" }}
        >
          <Icon name={slide.icon} size={40} strokeWidth={1.5} className="mb-4 opacity-90" />
          <p className="font-display text-xl font-semibold leading-snug drop-shadow">
            {slide.caption}
          </p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
