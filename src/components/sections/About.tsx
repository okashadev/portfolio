"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { person } from "@/lib/site";
import { FadeUp } from "@/components/ui/Reveal";
import { ScrollWords } from "@/components/ui/ScrollWords";

const facts = [
  ["Based in", "Karachi, Pakistan"],
  ["Focus", "Laravel · Next.js · React"],
  ["Education", "HDSE + SBTE, Aptech (2023 – 2026)"],
  ["Previously", "iPlexSoft, Nov 2023 – Jan 2025"],
] as const;

export function About() {
  const figRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: figRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative px-5 pb-28 pt-28 sm:px-10 sm:pb-40 sm:pt-44"
    >
      <div className="mx-auto max-w-[1800px]">
        <FadeUp>
          <h2 id="about-title" className="label mb-10 text-dim">
            (02) — About
          </h2>
        </FadeUp>

        <ScrollWords
          className="max-w-[24ch] font-display text-[clamp(2.4rem,6.4vw,6.2rem)] leading-[1.04] tracking-[-0.02em] sm:max-w-[26ch]"
          text="I’m a full-stack developer from Karachi who turns *requirements* into working software — Laravel and REST APIs on the server, Next.js and React on the screen, MySQL or PostgreSQL underneath."
        />

        <div className="mt-24 grid gap-14 sm:mt-36 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <motion.div
              ref={figRef}
              data-cursor="Hi"
              className="group relative aspect-[4/5] overflow-hidden rounded-md bg-paper-2"
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.div className="absolute -inset-y-[10%] inset-x-0" style={{ y: reduce ? 0 : imgY }}>
                <Image
                  src="/img/portrait.jpg"
                  alt={`Portrait of ${person.name}`}
                  fill
                  sizes="(min-width: 1024px) 30vw, 92vw"
                  className="object-cover grayscale contrast-[1.05] transition-[filter,transform] duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </motion.div>
            </motion.div>
            <p className="label mt-4 flex justify-between text-dim">
              <span>{person.name}</span>
              <span>Karachi, PK</span>
            </p>
          </div>

          <div className="flex flex-col justify-end gap-14 lg:col-span-7 lg:col-start-6">
            <FadeUp className="max-w-xl space-y-5 text-lg leading-relaxed">
              <p>
                I’ve built web applications, REST APIs and database-driven systems, from the first responsive layout to
                the query behind it.
              </p>
              <p className="text-dim">
                At iPlexSoft I started as a frontend developer and grew into full-stack work: maintaining Laravel
                applications, wiring Next.js clients to their APIs and designing efficient MySQL schemas. I like turning
                messy real-world requirements into clean, maintainable software.
              </p>
            </FadeUp>

            <FadeUp delay={0.1}>
              <dl className="border-t border-[var(--line-on-paper)]">
                {facts.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-[var(--line-on-paper)] py-4 sm:grid-cols-[10rem_1fr]"
                  >
                    <dt className="label pt-1 text-dim">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
