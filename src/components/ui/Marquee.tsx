"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";
import { Asterisk } from "./Icons";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/** Endless skills ticker. Drifts on its own, speeds up and flips direction with scroll velocity. */
export function Marquee({ items }: { items: readonly string[] }) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef);
  const base = useMotionValue(0);
  const dir = useRef(1);

  const BASE_SPEED = 0.8;

  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), {
    damping: 50,
    stiffness: 400,
  });
  const boost = useTransform(velocity, [-1500, 0, 1500], [-2.5, 0, 2.5], {
    clamp: false,
  });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return;
    const b = boost.get();
    if (b < -0.05) dir.current = -1;
    else if (b > 0.05) dir.current = 1;
    const step = dir.current * BASE_SPEED * (delta / 1000);
    base.set(base.get() + step + dir.current * Math.abs(b) * step);
  });

  const row = (hidden: boolean) => (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {[...items, ...items].map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center">
          <span
            className={`px-[0.35em] font-display text-[clamp(1.8rem,3.6vw,3.25rem)] leading-none ${i % 2 ? "italic" : ""}`}
          >
            {item}
          </span>
         <Asterisk className="text-[clamp(0.8rem,1.3vw,1.15rem)] text-ember" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={wrapRef}
      className="relative z-10 overflow-hidden border-y border-[var(--line-on-paper)] bg-paper py-4 sm:py-5"
      aria-label="Technologies I work with"
    >
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        {row(false)}
        {row(true)}
      </motion.div>
    </div>
  );
}
