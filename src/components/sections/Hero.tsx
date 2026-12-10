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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-6 pt-24 sm:px-10 sm:pb-8 sm:pt-28"
    >
      {/* top row */}
      <div className="relative z-10 flex flex-col gap-8 lg:max-w-[34rem]">
        <FadeUp on="intro" delay={0.1}>
          <p className="label flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
            </span>
            Open to full-stack roles
          </p>
        </FadeUp>

        <FadeUp on="intro" delay={0.25}>
          <p className="balance font-display text-[clamp(1.7rem,3.2vw,2.75rem)] leading-[1.12]">
            I build the <em>whole thing</em> — the interface, the API and the database underneath.
          </p>
        </FadeUp>

        <FadeUp on="intro" delay={0.4} className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Magnetic strength={0.25}>
            <a
              href="#work"
              className="group flex items-center gap-3 rounded-full bg-ink px-5 py-3.5 sm:px-6 text-sm font-medium text-paper transition-colors hover:bg-ember hover:text-ink"
            >
              See selected work
              <ArrowDown className="text-base transition-transform duration-500 group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-full border border-[var(--line-on-paper)] px-5 py-3.5 sm:px-6 text-sm font-medium transition-colors hover:border-ink"
            >
              Get in touch
              <ArrowUpRight className="text-base transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
        </FadeUp>
      </div>

      {/* 3D layer: its own band on small screens, floats behind/over the headline on desktop */}
      <motion.div
        aria-hidden
        className="pointer-events-none relative z-20 -mx-5 mt-6 [mask-image:linear-gradient(to_bottom,#000_78%,transparent)] h-[34svh] min-h-[15rem] sm:-mx-10 lg:absolute lg:inset-auto lg:right-[-2%] lg:top-[4%] lg:mx-0 lg:mt-0 lg:h-[68%] lg:w-[62%]"
        style={{ y: sceneY }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <LayersScene className="h-full w-full" />
      </motion.div>

      {/* name */}
      <div className="relative z-10 mt-6 lg:mt-10">
        <motion.h1
          style={{ y: nameY }}
          className="font-display text-[clamp(5rem,min(23.5vw,27svh),23rem)] leading-[0.8] tracking-[-0.035em]"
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
          delay={0.7}
          className="mt-8 flex items-end justify-between gap-6 border-t border-[var(--line-on-paper)] pt-4"
        >
          <p className="label max-w-[16rem] leading-relaxed text-dim">
            Laravel · Next.js · React
            <br />
            PostgreSQL · MySQL
          </p>
          <p className="label hidden text-dim sm:block">Scroll</p>
          <p className="label text-right text-dim">
            Karachi
            <br />
            Pakistan
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
