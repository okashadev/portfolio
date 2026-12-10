"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny store that says "the preloader is out of the way, start the entrance animations".
 * Hero / header read it so their timing never depends on how long the preloader took.
 */
let ready = false;
const listeners = new Set<() => void>();

export function setIntroReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((l) => l());
}

export function useIntroReady() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => ready,
    () => false,
  );
}
