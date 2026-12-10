"use client";

import { motion } from "motion/react";
import { useIntroReady } from "@/lib/ready";

const EASE = [0.16, 1, 0.3, 1] as const;

type Common = { children: React.ReactNode; className?: string; delay?: number };

/** Masked slide-up for headings. `on="intro"` waits for the preloader, `on="view"` waits for scroll. */
export function MaskReveal({
  children,
  className = "",
  delay = 0,
  on = "view",
}: Common & { on?: "view" | "intro" }) {
  const ready = useIntroReady();
  const anim =
    on === "intro"
      ? { animate: ready ? { y: "0%" } : undefined }
      : { whileInView: { y: "0%" }, viewport: { once: true, margin: "-8% 0px" } };

  return (
    <span className={`block overflow-hidden pb-[0.14em] -mb-[0.14em] ${className}`}>
      <motion.span
        data-reveal
        className="block will-change-transform"
        initial={{ y: "112%" }}
        {...anim}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Soft fade + rise for blocks of content. */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  on = "view",
  y = 26,
}: Common & { on?: "view" | "intro"; y?: number }) {
  const ready = useIntroReady();
  const anim =
    on === "intro"
      ? { animate: ready ? { opacity: 1, y: 0 } : undefined }
      : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-8% 0px" } };

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      {...anim}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
