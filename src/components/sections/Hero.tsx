// src/components/sections/Hero.tsx
"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useIntroReady } from "@/lib/ready";
import { FadeUp, MaskReveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { ArrowDown, ArrowUpRight } from "@/components/ui/Icons";

// three.js is only fetched on the client, after the first paint
const LayersScene = dynamic(() => import("@/components/three/LayersScene").then((m) => m.LayersScene), {
  ssr: false,
});

// one shared button style = same height/padding everywhere
const btn =
  "group inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-300 sm:gap-2.5 sm:px-6";

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="label text-dim">{label}</p>
      <p className="mt-2 text-sm leading-snug">{children}</p>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroReady();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-6 pt-28 sm:px-10 sm:pb-7 sm:pt-32 lg:pt-[max(7.5rem,15svh)]"
    >
      {/* intro: statement + actions */}
      <div className="relative z-10 flex flex-col gap-7 sm:gap-9 lg:max-w-[33rem]">
        <FadeUp on="intro" delay={0.1}>
          <p className="balance font-display text-[clamp(1.75rem,3.1vw,2.9rem)] leading-[1.1] tracking-[-0.01em]">
            I build the <em>whole thing</em> — the interface, the API and the database underneath.
          </p>
        </FadeUp>

        <FadeUp on="intro" delay={0.25} className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Magnetic strength={0.25}>
            <a href="#work" className={`${btn} bg-ink text-paper hover:bg-ember hover:text-ink`}>
              See selected work
              <ArrowDown className="text-base transition-transform duration-500 group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a href="#contact" className={`${btn} border border-[var(--line-on-paper)] hover:border-ink`}>
              Get in touch
              <ArrowUpRight className="text-base transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
        </FadeUp>
      </div>

      {/* 3D layer: its own band on small screens, floats on the right on desktop */}
      <motion.div
        aria-hidden
        className="pointer-events-none relative z-20 -mx-5 mt-4 h-[30svh] min-h-[14rem] [mask-image:linear-gradient(to_bottom,#000_88%,transparent)] sm:-mx-10 lg:absolute lg:inset-auto lg:right-[-2%] lg:top-[6%] lg:mx-0 lg:mt-0 lg:h-[66%] lg:w-[62%]"
        style={{ y: sceneY }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <LayersScene className="h-full w-full" />
      </motion.div>

      {/* name + meta, pinned to the bottom of the screen */}
      <div className="relative z-10 mt-auto pt-8 lg:pt-10">
        <motion.h1
          style={{ y: nameY }}
          className="font-display text-[clamp(4.6rem,min(21vw,22svh),20rem)] leading-[0.8] tracking-[-0.035em]"
        >
          <MaskReveal on="intro" delay={0.05}>
            Okasha
          </MaskReveal>
          <MaskReveal on="intro" delay={0.17} className="sm:pl-[10vw]">
            <span className="italic">Hashim</span>
          </MaskReveal>
          <span className="sr-only"> — Full-Stack Web Developer in Karachi, Pakistan</span>
        </motion.h1>

        <FadeUp
          on="intro"
          delay={0.6}
          className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--line-on-paper)] pt-4 sm:mt-8 sm:grid-cols-3"
        >
          <Meta label="Based in">Karachi, Pakistan</Meta>
          <Meta label="Focus">Laravel · Node.js · Express · Next.js</Meta>
          <p className="label hidden items-end justify-end gap-2 text-dim sm:flex">
            Scroll <ArrowDown className="text-sm" />
          </p>
        </FadeUp>
      </div>
    </section>
  );
}