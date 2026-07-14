"use client";

import { useEffect, useState } from "react";
import { useOnboarding } from "@/context/OnboardingContext";
import {
  SUMMARY_COMMUNITIES,
  SUMMARY_SIDEQUESTS,
  SUMMARY_TWINS,
  TRENDING_AT_WORK,
} from "@/lib/data/content";
import { Button, Card } from "@/components/ui";
import { PersonaAvatar } from "@/components/Avatar";
import { Icon } from "@/components/Icon";
import Progress from "@/components/Progress";
import { StoryViewer, type StoryPerson } from "@/components/StoryViewer";
import { TWIN_STORIES } from "@/lib/data/stories";
import { AnimatePresence } from "framer-motion";

const totalMembers = SUMMARY_COMMUNITIES.reduce((sum, c) => sum + c.members, 0);
const topTwin = SUMMARY_TWINS[0];
const restTwins = SUMMARY_TWINS.slice(1);
const featuredCommunity = SUMMARY_COMMUNITIES[0];
const restCommunities = SUMMARY_COMMUNITIES.slice(1);
const featuredQuest = SUMMARY_SIDEQUESTS[0];
const restQuests = SUMMARY_SIDEQUESTS.slice(1);

/** Twins with at least one story slide, in the same order as SUMMARY_TWINS
 *  so a twin's array index doubles as its story-reel index. */
const storyPeople: StoryPerson[] = SUMMARY_TWINS.map((t) => ({
  name: t.name,
  initials: t.initials,
  slides: TWIN_STORIES[t.name] ?? [],
})).filter((p) => p.slides.length > 0);

/**
 * Summary — community reveal. Four modules + a rotating "Trending At Work"
 * ticker. Each module leads with one featured, larger row/card (best-match
 * twin, top community, next event) the way the rest of the list can't — an
 * asymmetric hierarchy instead of a flat stack — then falls back to compact
 * rows for the remainder. The Insights module is conditional on whether a
 * device was connected in the (conditional) Devices step.
 */
export default function SummaryScreen() {
  const { state, next } = useOnboarding();
  const [ticker, setTicker] = useState(0);
  const [storyIndex, setStoryIndex] = useState<number | null>(null);
  const hasDevice = !!state.connectedDevice;

  useEffect(() => {
    const id = setInterval(
      () => setTicker((t) => (t + 1) % TRENDING_AT_WORK.length),
      2600
    );
    return () => clearInterval(id);
  }, []);

  const trending = TRENDING_AT_WORK[ticker];

  return (
    <div className="app-frame px-5">
      <Progress screen="summary" />

      {/* Trending ticker */}
      <div className="pane-1 mb-3 flex items-center gap-2 overflow-hidden rounded-full px-4 py-2 text-xs">
        <span className="font-semibold text-ink-soft">Trending at work</span>
        <span key={ticker} className="animate-fade-up inline-flex items-center gap-1.5 text-ink">
          <Icon name={trending.icon} size={13} />
          {trending.text}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-4">
        <h1 className="font-display text-[32px] font-bold leading-[1.05] text-ink">
          Your people are{" "}
          <span className="italic font-normal text-[color:var(--primary-strong)]">
            here.
          </span>
        </h1>
        <p className="mb-5 mt-2 text-sm text-ink-soft">
          <span className="tnum font-bold text-ink">{topTwin.match}%</span> match with{" "}
          {topTwin.name} — your closest twin at work.
        </p>

        {/* 1. Corporate Twins — best match gets a featured row (bigger
            avatar, bolder stat); the rest stay compact grouped rows. Each
            avatar carries a story ring when that person has a story reel
            (see storyPeople) — tap to watch, Instagram-style. */}
        <Module title="Corporate Twins" cta="See all twins">
          <Card className="mb-2.5 flex items-center gap-3.5 p-4" elevation={2}>
            <StoryRing
              hasStory={storyPeople.some((p) => p.name === topTwin.name)}
              onClick={() =>
                setStoryIndex(storyPeople.findIndex((p) => p.name === topTwin.name))
              }
            >
              <PersonaAvatar initials={topTwin.initials} seed={topTwin.name} size={56} />
            </StoryRing>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-lg font-bold text-ink">{topTwin.name}</span>
                <span className="tnum shrink-0 text-xl font-bold text-[color:var(--sun)]">
                  {topTwin.match}%
                </span>
              </div>
              <span className="pane-1 mt-1.5 inline-block max-w-full truncate rounded-full px-2.5 py-1 text-xs font-medium text-ink-soft">
                {topTwin.reasons[0]}
              </span>
            </div>
          </Card>
          {restTwins.length > 0 && (
            <Card className="divide-y divide-[color:var(--line)]">
              {restTwins.map((t) => (
                <div key={t.name} className="flex items-center gap-3 px-4 py-3.5">
                  <StoryRing
                    hasStory={storyPeople.some((p) => p.name === t.name)}
                    onClick={() =>
                      setStoryIndex(storyPeople.findIndex((p) => p.name === t.name))
                    }
                  >
                    <PersonaAvatar initials={t.initials} seed={t.name} size={46} />
                  </StoryRing>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-ink">{t.name}</span>
                      <span className="tnum shrink-0 text-sm font-bold text-[color:var(--sun)]">
                        {t.match}%
                      </span>
                    </div>
                    <span className="pane-1 mt-1 inline-block max-w-full truncate rounded-full px-2.5 py-1 text-xs font-medium text-ink-soft">
                      {t.reasons[0]}
                    </span>
                  </div>
                </div>
              ))}
            </Card>
          )}
        </Module>

        {/* 2. Communities — the top pick leads as a full-width feature card;
            the rest scroll as compact cards beside each other. */}
        <Module title="Communities">
          <Card
            className="mb-3 flex items-center gap-4 p-5"
            elevation={2}
            style={{
              background: "linear-gradient(135deg, var(--primary-container) 0%, var(--surface) 75%)",
            }}
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[color:var(--on-primary)]" style={{ background: "var(--primary-strong)" }}>
              <Icon name={featuredCommunity.icon} size={24} />
            </div>
            <div className="min-w-0 flex-1">
              <span className="pane-1 mb-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-soft">
                Top pick for you
              </span>
              <div className="font-display text-lg font-bold leading-tight text-ink">
                {featuredCommunity.name}
              </div>
              <div className="text-xs text-ink-soft">{featuredCommunity.members} members</div>
            </div>
            <Button variant="secondary" className="shrink-0 !py-2 text-sm">
              Join
            </Button>
          </Card>
          {restCommunities.length > 0 && (
            <div className="-mx-5 flex gap-3 overflow-x-auto no-scrollbar px-5">
              {restCommunities.map((c) => (
                <Card key={c.id} className="w-40 shrink-0 p-4">
                  <div className="pane-1 mb-2 flex h-10 w-10 items-center justify-center rounded-full text-ink">
                    <Icon name={c.icon} size={18} />
                  </div>
                  <div className="font-semibold leading-tight text-ink">{c.name}</div>
                  <div className="mt-0.5 text-xs text-ink-soft">
                    {c.members} members
                  </div>
                  <Button variant="secondary" className="mt-3 w-full !py-2 text-sm">
                    Join
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </Module>

        {/* 3. Happening Soon — the next event leads as an accent "ticket"
            card; the rest stay grouped rows. */}
        <Module title="Happening Soon">
          <div
            className="relative mb-2.5 overflow-hidden rounded-card p-4 text-[color:var(--on-primary)]"
            style={{ background: "var(--primary-strong)" }}
          >
            <Icon
              name={featuredQuest.icon}
              size={72}
              strokeWidth={1}
              className="pointer-events-none absolute -right-3 -top-3 opacity-15"
            />
            <span className="relative text-[10px] font-bold uppercase tracking-widest opacity-70">
              Up next
            </span>
            <div className="relative mt-0.5 font-display text-base font-bold leading-tight">
              {featuredQuest.name}
            </div>
            <div className="relative mt-1 text-xs opacity-80">{featuredQuest.when}</div>
          </div>
          {restQuests.length > 0 && (
            <Card className="divide-y divide-[color:var(--line)]">
              {restQuests.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between px-4 py-3"
                >
                  <span className="font-medium text-ink">{q.name}</span>
                  <span className="text-xs text-ink-soft">{q.when}</span>
                </div>
              ))}
            </Card>
          )}
        </Module>

        {/* 4. Insights — conditional on device connection. A compact row,
            not a paragraph card — the headline number/name does the work
            a sentence used to. */}
        <Module title="Insights">
          {hasDevice ? (
            <Card className="flex items-center gap-3 p-4">
              <span className="pane-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink">
                <Icon name="trophy" size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold text-ink">
                  Weekend Step Challenge
                </div>
                <div className="text-xs text-ink-soft">
                  A strong first win, from your synced activity
                </div>
              </div>
              <Button variant="secondary" className="shrink-0 !py-2 text-sm">
                Join
              </Button>
            </Card>
          ) : (
            <Card className="p-4 text-sm text-ink-soft">
              Connect a device later for activity insights and leaderboards.
            </Card>
          )}
        </Module>

        {/* Global stats footer — real counts from the same data these
            modules render, not fabricated numbers. */}
        <div className="mt-2 flex items-center justify-center gap-10 border-t border-[color:var(--line)] pt-5">
          <div className="text-center">
            <div className="tnum font-display text-2xl font-bold text-ink">{totalMembers}</div>
            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
              Members Near You
            </div>
          </div>
          <div className="h-8 w-px" style={{ background: "var(--line)" }} />
          <div className="text-center">
            <div className="tnum font-display text-2xl font-bold text-ink">
              {SUMMARY_COMMUNITIES.length}
            </div>
            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
              Communities
            </div>
          </div>
        </div>
      </div>

      <div className="pb-8 pt-2">
        <Button className="w-full" onClick={next}>
          Show me around →
        </Button>
      </div>

      <AnimatePresence>
        {storyIndex !== null && (
          <StoryViewer
            people={storyPeople}
            startIndex={storyIndex}
            onClose={() => setStoryIndex(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/** Wraps an avatar in an Instagram-style gradient ring when its person has
 *  a story to show — a plain pass-through otherwise. */
function StoryRing({
  hasStory,
  onClick,
  children,
}: {
  hasStory: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  if (!hasStory) return <>{children}</>;
  return (
    <button
      onClick={onClick}
      className="pressable shrink-0 rounded-full p-[2.5px]"
      style={{
        background:
          "conic-gradient(from 180deg, var(--sun), var(--amber), var(--accent-strong), var(--sun))",
      }}
      aria-label="View story"
    >
      <span className="block rounded-full bg-[color:var(--surface)] p-[2px]">
        {children}
      </span>
    </button>
  );
}

function Module({
  title,
  cta,
  children,
}: {
  title: string;
  cta?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wide text-ink-soft">
          {title}
        </h2>
        {cta && (
          <button className="text-xs font-medium text-[color:var(--sun)]">
            {cta}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}
