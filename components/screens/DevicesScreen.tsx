"use client";

import { useState } from "react";
import { useOnboarding } from "@/context/OnboardingContext";
import { DEVICES, DEVICES_COPY } from "@/lib/data/devices";
import { Button, Card } from "@/components/ui";
import { GlowBadge } from "@/components/GlowBadge";
import { Icon } from "@/components/Icon";
import Progress from "@/components/Progress";

/**
 * Devices (conditional — only reached when a Sports/Fitness cluster was
 * right-swiped / More-leaning on Events). Staged as a permission-request
 * hero — glow badge, headline, a single grouped list of selectable options,
 * Continue/Later — the shape of a native OS permission screen (structural
 * reference: a phone's Health-data consent screen), rebuilt in our flat
 * ink-on-paper language rather than copied. Picking a row selects it
 * in-place; Continue commits the choice, so there's one deliberate act
 * instead of the first tap silently deciding for you.
 */
export default function DevicesScreen() {
  const { dispatch, next } = useOnboarding();
  const [selected, setSelected] = useState<string | null>(null);

  function commit() {
    if (!selected) return;
    dispatch({ type: "CONNECT_DEVICE", id: selected });
    next();
  }

  return (
    <div className="app-frame px-6">
      <div className="relative">
        <Progress screen="devices" />
        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-sm font-medium text-ink-soft hover:text-ink"
        >
          Later →
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <div
          className="animate-fade-up self-center"
          style={{ animationDelay: "20ms" }}
        >
          <GlowBadge size={128} glow="rgba(255,122,51,0.45)">
            <div
              className="flex h-[4.75rem] w-[4.75rem] items-center justify-center rounded-[1.75rem] text-white"
              style={{ background: "var(--sun-grad)", boxShadow: "var(--shadow-2)" }}
            >
              <Icon name="trophy" size={32} />
            </div>
          </GlowBadge>
        </div>

        <h1
          className="animate-fade-up mt-1 text-center text-2xl font-bold leading-tight text-ink"
          style={{ animationDelay: "80ms" }}
        >
          {DEVICES_COPY.title}
        </h1>
        <p
          className="animate-fade-up mt-2 text-center text-sm text-ink-soft"
          style={{ animationDelay: "120ms" }}
        >
          {DEVICES_COPY.subtitle}
        </p>

        <Card
          className="animate-fade-up mt-8 overflow-hidden"
          style={{ animationDelay: "180ms" }}
        >
          {DEVICES.map((d, i) => {
            const active = selected === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setSelected(d.id)}
                className={`pressable flex w-full items-center gap-4 px-4 py-3.5 text-left ${
                  i > 0 ? "border-t border-[color:var(--line)]" : ""
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                    active ? "text-white" : "pane-1 text-ink"
                  }`}
                  style={active ? { background: "var(--sun-grad)" } : undefined}
                >
                  <Icon name={d.icon} size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{d.name}</span>
                  <span className="block text-xs text-ink-soft">{d.reason}</span>
                </span>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                    active
                      ? "border-ink bg-ink text-[color:var(--accent-ink)]"
                      : "border-[color:var(--line)]"
                  }`}
                >
                  {active && <Icon name="check" size={12} strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </Card>
      </div>

      <div className="pb-10 pt-4">
        <Button className="w-full" disabled={!selected} onClick={commit}>
          Continue
        </Button>
      </div>
    </div>
  );
}
