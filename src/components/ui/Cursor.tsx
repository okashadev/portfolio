"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

type Mode = "idle" | "link" | "label";

/** Custom cursor. Only mounts for real pointers (mouse/trackpad); touch & keyboard users never see it. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.35 });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let active = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!active) {
        active = true;
        setEnabled(true);
        document.documentElement.classList.add("has-cursor");
      }
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor], a, button, [role='button']");
      if (!el) return setMode("idle");
      const text = el.dataset.cursor;
      if (text) {
        setLabel(text);
        setMode("label");
      } else setMode("link");
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = mode === "label" ? 92 : mode === "link" ? 44 : 10;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[120]"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full ${
          mode === "label" ? "bg-ember text-ink" : "bg-white mix-blend-difference"
        }`}
        animate={{ width: size, height: size }}
        transition={{ type: "spring", stiffness: 400, damping: 32 }}
      >
        {mode === "label" && <span className="label whitespace-nowrap">{label}</span>}
      </motion.div>
    </motion.div>
  );
}
