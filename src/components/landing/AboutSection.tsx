"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import {
  Code2,
  Database,
  Terminal,
  CheckCircle2,
  Briefcase,
  GraduationCap,
} from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const featureCards: FeatureCardProps[] = [
  {
    icon: <Code2 className="w-4 h-4 text-cyan-400" />,
    title: "Full-Stack Web Dev",
    description:
      "Proficient in Next.js, React, and Laravel for building scalable end-to-end applications.",
  },
  {
    icon: <Database className="w-4 h-4 text-purple-400" />,
    title: "Database Architecture",
    description:
      "Expertise in PostgreSQL, MySQL, and Prisma ORM with query optimization.",
  },
  {
    icon: <Terminal className="w-4 h-4 text-emerald-400" />,
    title: "RESTful APIs & DX",
    description:
      "Designing robust APIs, seamless integrations, and responsive frontend UIs.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="w-full bg-[#030712] text-white py-20 px-6 relative overflow-hidden font-sans"
    >
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-4/5 rounded-2xl p-px bg-linear-to-b from-cyan-500/30 via-purple-500/20 to-slate-800/40 shadow-[0_0_50px_rgba(6,182,212,0.15)] group">
              <div className="absolute -inset-1 rounded-2xl bg-linear-to-r from-cyan-500/20 to-purple-600/20 blur-xl opacity-70 group-hover:opacity-100 transition duration-700 pointer-events-none" />

              <div className="relative w-full h-full rounded-2xl bg-slate-950 overflow-hidden flex flex-col justify-end">
                <Image
                  src="/img/okasha_hashim.jpg"
                  alt="Okasha Hashim Profile"
                  fill
                  className="object-cover object-center grayscale contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />

                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90" />

                <motion.div
                  whileHover={{ y: -2 }}
                  className="relative z-10 m-4 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-md flex items-center gap-3.5 shadow-lg"
                >
                  <div className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-800/50 text-cyan-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-slate-100 tracking-wide">
                      Okasha Hashim
                    </h4>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                      Full-Stack Web Developer
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-8">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                ABOUT ME
              </span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 leading-[1.15]"
            >
              Building responsive interfaces &amp; robust backend systems.
            </motion.h2>

            <motion.div
              variants={itemVariants}
              className="space-y-4 text-slate-400 text-sm sm:text-base leading-relaxed"
            >
              <p>
                I&apos;m a Full-Stack Web Developer with professional experience
                building web applications using{" "}
                <span className="text-cyan-300 font-medium">
                  Laravel, React, and Next.js
                </span>
                . I&apos;ve worked on RESTful APIs, database-driven systems, responsive
                interfaces, and full-stack applications.
              </p>
              <p>
                During my time at{" "}
                <span className="text-slate-200 font-medium">iPlexSoft</span>, I
                contributed to building and maintaining web applications using
                Laravel, integrating client-side APIs with Next.js, and designing
                efficient MySQL databases. I enjoy turning real-world
                requirements into clean, maintainable software.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
            >
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/60 border border-slate-800/80 text-xs text-slate-300">
                <Briefcase className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  Web Dev at <strong>iPlexSoft</strong> (Nov 2023 - Jan 2025)
                </span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/60 border border-slate-800/80 text-xs text-slate-300">
                <GraduationCap className="w-4 h-4 text-purple-400 shrink-0" />
                <span>
                  HDSE + SBTE - <strong>APTECH</strong> (2023 - 2026)
                </span>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2"
            >
              {featureCards.map((card) => (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -4, borderColor: "rgba(6, 182, 212, 0.4)" }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col justify-between space-y-3 group hover:bg-slate-900/60"
                >
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-slate-800/80 border border-slate-700/50 group-hover:border-cyan-500/50 transition">
                      {card.icon}
                    </div>
                    <h3 className="text-xs sm:text-sm font-semibold text-slate-200">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-[12px] text-slate-400 leading-normal">
                    {card.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};