"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  SUMMARY_COMMUNITIES,
  SUMMARY_SIDEQUESTS,
  SUMMARY_TWINS,
} from "@/lib/data/content";
import { Card, Chip } from "@/components/ui";
import { PersonaAvatar } from "@/components/Avatar";
import { Icon, type IconName } from "@/components/Icon";

/**
 * The real Home screen. It exists so the Walkthrough can spotlight ACTUAL
 * rendered elements (each carries a data-tour attribute) rather than a mocked
 * illustration. `createMenuOpen` reveals the create quick-action menu inline,
 * which the walkthrough toggles on its "create" stop.
 */
export default function HomeScreen({
  createMenuOpen = false,
}: {
  createMenuOpen?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="app-frame">
      {/* Top bar */}
      <header className="pane-1 sticky top-0 z-10 flex items-center justify-between px-4 py-3">
        <div
          data-tour="toggle"
          className="pane-1 flex h-9 items-center rounded-full p-1 text-sm"
        >
          <span className="flex h-full items-center rounded-full bg-ink px-3.5 font-semibold text-[color:var(--accent-ink)]">
            Global
          </span>
          <span className="flex h-full items-center px-3.5 font-medium text-ink-soft">
            Company
          </span>
        </div>
        <button
          data-tour="calendar"
          className="pressable glass-2 flex h-9 w-9 items-center justify-center rounded-full text-ink"
          aria-label="Calendar"
        >
          <Icon name="calendar" size={17} />
        </button>
      </header>

      {/* Scroll body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-24 pt-3">
        {/* Search */}
        <div
          data-tour="search"
          className="pane-1 mb-5 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-ink-soft"
        >
          <Icon name="search" size={16} />
          Search people, communities, events…
        </div>

        {/* Twins */}
        <section data-tour="twins" className="mb-6">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-ink-soft">
            Your Corporate Twins
          </h2>
          <div className="-mx-4 flex gap-3 overflow-x-auto no-scrollbar px-4">
            {SUMMARY_TWINS.map((t) => (
              <Card key={t.name} className="w-36 shrink-0 p-3 text-center">
                <PersonaAvatar
                  initials={t.initials}
                  seed={t.name}
                  size={48}
                  className="mx-auto mb-2"
                />
                <div className="text-sm font-semibold text-ink">{t.name}</div>
                <div className="text-xs font-bold text-[color:var(--sun)]">
                  {t.match}% match
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Communities — one grouped card of rows instead of a stack of
            separate cards, so the feed costs a lot less scroll. */}
        <section data-tour="communities" className="mb-6">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-ink-soft">
            Communities
          </h2>
          <Card className="divide-y divide-[color:var(--line)]">
            {SUMMARY_COMMUNITIES.map((c) => (
              <div key={c.id} className="flex items-center gap-3 px-4 py-3">
                <span className="pane-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink">
                  <Icon name={c.icon} size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-ink">
                    {c.name}
                  </span>
                  <span className="block text-xs text-ink-soft">
                    {c.members} members
                  </span>
                </span>
                <Chip>Joined</Chip>
              </div>
            ))}
          </Card>
        </section>

        {/* Feed — same grouped-rows treatment; the per-item "Upcoming near
            you" header was repeating 3x for no new information, dropped in
            favor of the section heading carrying that context once. */}
        <section data-tour="feed">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-ink-soft">
            Your Feed
          </h2>
          <Card className="divide-y divide-[color:var(--line)]">
            {SUMMARY_SIDEQUESTS.map((q) => (
              <div key={q.id} className="flex items-center gap-3 px-4 py-3">
                <span className="pane-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink">
                  <Icon name={q.icon} size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-ink">
                    {q.name}
                  </span>
                  <span className="block text-xs text-ink-soft">{q.when}</span>
                </span>
                <Chip>RSVP</Chip>
              </div>
            ))}
          </Card>
        </section>
      </div>

      {/* Bottom nav */}
      <nav className="glass-1 absolute inset-x-0 bottom-0 flex items-center justify-around border-x-0 border-b-0 px-2 py-2">
        <NavItem tour="tab-discover" icon="compass" label="Discover" active />
        <NavItem icon="layers" label="Communities" />
        <div className="relative -mt-6">
          <button
            data-tour="create"
            className="pressable bg-ink flex h-14 w-14 items-center justify-center rounded-full text-white"
            style={{
              boxShadow: "var(--shadow-3), 0 0 0 6px rgba(255,122,51,0.14)",
            }}
            aria-label="Create"
            aria-expanded={createMenuOpen}
          >
            <Icon name="plus" size={24} />
          </button>
          <AnimatePresence>
            {createMenuOpen && (
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
                transition={
                  reduce
                    ? { duration: 0.12 }
                    : { duration: 0.18, ease: [0.23, 1, 0.32, 1] }
                }
                style={{ transformOrigin: "bottom center" }}
                className="glass-3 absolute bottom-16 left-1/2 w-44 -translate-x-1/2 rounded-2xl p-2"
              >
                <QuickAction icon="calendar" label="Create Event" />
                <QuickAction icon="trophy" label="Start Challenge" />
                <QuickAction icon="camera" label="Post to Feed" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <NavItem icon="trophy" label="Challenges" />
        <NavItem tour="tab-profile" icon="profile" label="Profile" />
      </nav>
    </div>
  );
}

function NavItem({
  icon,
  label,
  tour,
  active = false,
}: {
  icon: IconName;
  label: string;
  tour?: string;
  active?: boolean;
}) {
  return (
    <button
      data-tour={tour}
      className={`pressable flex flex-col items-center gap-0.5 px-2 text-[10px] ${
        active ? "text-ink" : "text-ink-soft"
      }`}
    >
      <Icon name={icon} size={19} />
      {label}
    </button>
  );
}

function QuickAction({ icon, label }: { icon: IconName; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm text-ink hover:bg-white/40">
      <Icon name={icon} size={16} />
      {label}
    </div>
  );
}
