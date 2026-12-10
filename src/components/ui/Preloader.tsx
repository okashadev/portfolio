"use client";

import { AnimatePresence, animate, motion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { setIntroReady } from "@/lib/ready";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

export const INTRO_KEY = "oh:intro-seen";

function shouldSkip() {
  try {
    if (sessionStorage.getItem(INTRO_KEY) === "1") return true;
  } catch {}
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const subscribe = () => () => {};

/**
 * Short intro curtain, shown once per session.
 * Skipped for reduced-motion users and repeat visits (see the inline script in layout.tsx,
 * which hides it before first paint so returning visitors never see a flash).
 */
export function Preloader() {
  const scroll = useSmoothScroll();
  // server + hydration render the curtain; the client then re-renders with the real answer
  const skip = useSyncExternalStore(subscribe, shouldSkip, () => false);
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const visible = !skip && !done;

  useEffect(() => {
    if (skip) {
      setIntroReady();
      return;
    }

    scroll.stop();
    const counter = animate(0, 100, {
      duration: 1.15,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {}
        setDone(true);
        scroll.start();
        window.setTimeout(setIntroReady, 350); // hero starts while the curtain is still lifting
      },
    });
    return () => counter.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="preloader fixed inset-0 z-[150] flex flex-col justify-between bg-ink p-6 text-paper sm:p-10"
          style={{ borderBottomLeftRadius: "50% 0vw", borderBottomRightRadius: "50% 0vw" }}
          exit={{
            y: "-100%",
            borderBottomLeftRadius: "50% 9vw",
            borderBottomRightRadius: "50% 9vw",
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          role="status"
          aria-label="Opening portfolio"
        >
          <div className="flex items-start justify-between">
            <span className="label text-dim-ink">Okasha Hashim</span>
            <span className="label text-dim-ink">Portfolio</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="font-display text-[clamp(6rem,22vw,20rem)] leading-[0.8] tabular-nums">
              {String(count).padStart(2, "0")}
            </span>
            <span className="label mb-2 flex items-center gap-2 text-dim-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              Opening
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
