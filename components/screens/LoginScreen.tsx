"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useOnboarding } from "@/context/OnboardingContext";
import { LOGIN_STEPS } from "@/lib/data/content";
import { spring, reducedFade } from "@/lib/motion";
import { Button } from "@/components/ui";
import { Icon } from "@/components/Icon";
import Progress from "@/components/Progress";

/**
 * Login — "Verify once. Belong for real." Two auth options. On tap, a ~3.6s
 * verification: four glass rows illuminate one at a time as each completes,
 * each holding a soft residual glow. Light filling in — worth the 3.6s watch.
 */
export default function LoginScreen() {
  const { next, dispatch } = useOnboarding();
  const reduce = useReducedMotion();
  const [verifying, setVerifying] = useState(false);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (!verifying) return;
    const timers = LOGIN_STEPS.map((_, i) =>
      setTimeout(() => setLit(i + 1), (i + 1) * 750)
    );
    const done = setTimeout(next, LOGIN_STEPS.length * 750 + 600);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [verifying]);

  function start(method: "linkedin" | "email") {
    dispatch({ type: "SET_AUTH", method });
    setVerifying(true);
  }

  return (
    <div className="app-frame px-6">
      <Progress screen="login" />

      {!verifying ? (
        <div className="flex flex-1 flex-col">
          <div className="flex flex-1 flex-col justify-center">
            <h1 className="text-[30px] font-medium leading-[1.1]">
              Verify once.
              <br />
              Belong for real.
            </h1>
            <p className="mt-4 text-sm text-ink-soft">
              We confirm you're a real professional at your company — once. Then
              you're matched by your after-work self.
            </p>
          </div>

          <div className="flex flex-col gap-3 pb-10">
            <Button onClick={() => start("linkedin")}>
              <span className="font-bold">in</span> Continue with LinkedIn
            </Button>
            <Button variant="secondary" onClick={() => start("email")}>
              <Icon name="mail" size={17} /> Continue with Work Email
            </Button>
            <p className="px-4 text-center text-xs text-ink-soft">
              We only verify identity. We never post or email on your behalf.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-center">
          <h2 className="mb-7 text-xl font-medium">Setting you up…</h2>
          <div className="flex flex-col gap-3">
            {LOGIN_STEPS.map((label, i) => {
              const isLit = i < lit;
              return (
                <motion.div
                  key={label}
                  className="pane-1 flex items-center gap-3 rounded-2xl px-4 py-3.5"
                  initial={false}
                  animate={{ opacity: isLit ? 1 : 0.45 }}
                  transition={reduce ? reducedFade : spring.screen}
                >
                  <motion.span
                    className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold"
                    animate={{ scale: isLit ? 1 : 0.85 }}
                    transition={reduce ? reducedFade : spring.tap}
                    style={
                      isLit
                        ? { background: "var(--sun)", color: "#ffffff" }
                        : { color: "var(--ink-soft)", border: "1px solid var(--line)" }
                    }
                  >
                    {isLit ? <Icon name="check" size={14} /> : i + 1}
                  </motion.span>
                  <span className="text-sm font-medium text-ink">{label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
