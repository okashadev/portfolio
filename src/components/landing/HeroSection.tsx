"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas").then((mod) => mod.HeroCanvas),
  { ssr: false },
);

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export const HeroSection: React.FC = () => {
  return (
    <motion.section
      variants={containerVariants}
      id="home"
      initial="hidden"
      animate="visible"
      className="w-full max-w-7xl mx-auto px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10"
    >
      {/* Left Text Content */}
      <div className="lg:col-span-7 space-y-6">
        {/* Availability Badge */}
        <motion.div variants={itemVariants} className="inline-block">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-300 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Available for Full-Stack &amp; Web Development Roles</span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-100"
        >
          Building Scalable Web Apps &amp;{" "}
          <span className="bg-linear-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">
            Robust API Architectures
          </span>
          .
        </motion.h1>

        {/* Subtitle / Bio */}
        <motion.p
          variants={itemVariants}
          className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed"
        >
          Full-Stack Web Developer specializing in Next.js, React, PHP, and
          Laravel. Focused on crafting responsive interfaces, high-performance
          RESTful APIs, and optimized database solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="/projects"
            target="_blank"
            className="flex items-center gap-2 bg-linear-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 text-slate-950 px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-[0_0_20px_rgba(34,211,238,0.25)]"
          >
            Explore Featured Work <ArrowUpRight size={16} />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="/contact"
            className="flex items-center gap-2 border border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-slate-300 px-6 py-3 rounded-xl font-semibold text-sm transition backdrop-blur-sm"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Realistic Metrics Cards */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 max-w-xl"
        >
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-slate-900/40 border border-slate-800/60 p-3.5 sm:p-4 rounded-xl backdrop-blur-sm"
          >
            <div className="text-xl sm:text-2xl font-bold text-cyan-400">
              Full-Stack
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400 mt-1">
              Next.js &amp; Laravel
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-slate-900/40 border border-slate-800/60 p-3.5 sm:p-4 rounded-xl backdrop-blur-sm"
          >
            <div className="text-xl sm:text-2xl font-bold text-slate-100">
              RESTful
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400 mt-1">
              APIs &amp; Microservices
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-slate-900/40 border border-slate-800/60 p-3.5 sm:p-4 rounded-xl backdrop-blur-sm"
          >
            <div className="text-xl sm:text-2xl font-bold text-purple-400">
              SQL / ORM
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400 mt-1">
              PostgreSQL &amp; Prisma
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        variants={itemVariants}
        className="lg:col-span-5 w-full flex justify-center mt-6 lg:mt-0"
      >
        <motion.div
          whileHover={{ borderColor: "rgba(6, 182, 212, 0.4)" }}
          className="relative w-full max-w-md sm:max-w-lg min-h-95 sm:min-h-105 rounded-2xl bg-slate-900/60 border border-slate-800/80 p-4 backdrop-blur-md shadow-2xl flex flex-col justify-between overflow-hidden group transition-all duration-300"
        >
          {/* Window Header Dots */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 z-20">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2 py-0.5 rounded">
              Interactive System
            </span>
          </div>

          {/* Canvas / Code Body */}
          <div className="relative w-full flex-1 my-3">
            <HeroCanvas />
          </div>

          {/* Window Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/50 text-[10px] font-mono text-slate-500 z-20">
            <span className="text-slate-400">Full-Stack Architecture</span>
            <span>TypeScript / PHP</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};
