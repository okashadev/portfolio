"use client";

import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";
import { createContext, useContext, useEffect, useMemo, useRef } from "react";

type ScrollApi = {
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; immediate?: boolean }) => void;
  stop: () => void;
  start: () => void;
};

const root = () => document.documentElement;

const nativeScrollTo: ScrollApi["scrollTo"] = (target) => {
  if (typeof target === "string") document.querySelector(target)?.scrollIntoView();
  else if (typeof target === "number") window.scrollTo(0, target);
  else target.scrollIntoView();
};

const fallback: ScrollApi = {
  scrollTo: nativeScrollTo,
  stop: () => {
    root().style.overflow = "hidden";
  },
  start: () => {
    root().style.overflow = "";
  },
};

const ScrollContext = createContext<ScrollApi>(fallback);
export const useSmoothScroll = () => useContext(ScrollContext);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockedRef = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
    });
    lenisRef.current = lenis;

    root().style.overflow = "";
    if (lockedRef.current) lenis.stop();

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
        if (!l) return nativeScrollTo(target);
        l.scrollTo(target, { offset: opts?.offset ?? 0, immediate: opts?.immediate, duration: 1.4 });
      },
      stop: () => {
        lockedRef.current = true;
        if (lenisRef.current) lenisRef.current.stop();
        else fallback.stop();
      },
      start: () => {
        lockedRef.current = false;
        lenisRef.current?.start();
        fallback.start(); 
      },
    }),
    [],
  );

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}