"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

/**
 * Big statement whose words light up as you scroll past.
 * Wrap a single word in *asterisks* to set it in italic ember.
 */
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.55"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((raw, i) => {
        const em = raw.includes("*");
        const word = raw.replace(/\*/g, "");
        const start = i / words.length;
        const end = start + 1.6 / words.length;
        return (
          <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, Math.min(end, 1)]} still={!!reduce} em={em}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  still,
  em,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
  em: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="mr-[0.24em] inline-block whitespace-nowrap">
      <motion.span
        style={{ opacity: still ? 1 : opacity }}
        className={em ? "italic text-ember" : undefined}
      >
        {children}
      </motion.span>
    </span>
  );
}
