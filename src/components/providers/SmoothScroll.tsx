"use client";

import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";
import { createContext, useContext, useEffect, useMemo, useRef } from "react";

type ScrollApi = {
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; immediate?: boolean }) => void;
  stop: () => void;
  start: () => void;
};

const noop: ScrollApi = {
  scrollTo: (target) => {
    if (typeof target === "string") document.querySelector(target)?.scrollIntoView();
    else if (typeof target === "number") window.scrollTo(0, target);
    else target.scrollIntoView();
  },
  stop: () => {
    document.documentElement.style.overflow = "hidden";
  },
  start: () => {
    document.documentElement.style.overflow = "";
  },
};

const ScrollContext = createContext<ScrollApi>(noop);
export const useSmoothScroll = () => useContext(ScrollContext);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: true, // plain <a href="#id"> links glide too
    });
    lenisRef.current = lenis;

    // one shared rAF loop: Motion drives Lenis, so scroll-linked animations never drift
    const update = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const api = useMemo<ScrollApi>(
    () => ({
      scrollTo: (target, opts) => {
        const l = lenisRef.current;
        if (!l) return noop.scrollTo(target);
        l.scrollTo(target, { offset: opts?.offset ?? 0, immediate: opts?.immediate, duration: 1.4 });
      },
      stop: () => (lenisRef.current ? lenisRef.current.stop() : noop.stop()),
      start: () => (lenisRef.current ? lenisRef.current.start() : noop.start()),
    }),
    [],
  );

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
