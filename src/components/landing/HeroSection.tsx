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
    <>
      <motion.section
        variants={containerVariants}
        id="home"
        initial="hidden"
        animate="visible"
        className="w-full max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 my-auto"
      >
        <div className="lg:col-span-7 space-y-6">
          <motion.div variants={itemVariants} className="inline-block">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-300 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for select technical leadership roles</span>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-100"
          >
            Crafting Resilient Systems{" "}
            <span className="bg-linear-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">
              &amp; Intuitive Product
            </span>{" "}
            Experiences.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed"
          >
            Staff Software Engineer &amp; Systems Architect with 10+ years
            shaping high-throughput distributed systems, event-driven streaming
            infrastructure, and high-craft UI platforms at enterprise scale.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-6 py-3 rounded-lg font-semibold text-sm transition shadow-[0_0_20px_rgba(34,211,238,0.25)]"
            >
              Explore Featured Work <ArrowUpRight size={16} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="flex items-center gap-2 border border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-slate-300 px-6 py-3 rounded-lg font-semibold text-sm transition backdrop-blur-sm"
            >
              Get In Touch
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-4 pt-6 max-w-xl"
          >
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl backdrop-blur-sm"
            >
              <div className="text-2xl font-bold text-cyan-400">10+</div>
              <div className="text-xs text-slate-500 mt-1">Yrs Experience</div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl backdrop-blur-sm"
            >
              <div className="text-2xl font-bold text-slate-100">99.99%</div>
              <div className="text-xs text-slate-500 mt-1">
                Reliability Shipped
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl backdrop-blur-sm"
            >
              <div className="text-2xl font-bold text-purple-400">40M+</div>
              <div className="text-xs text-slate-500 mt-1">
                Active Users Scaled
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="lg:col-span-5 flex justify-center"
        >
          <motion.div
            whileHover={{ borderColor: "rgba(6, 182, 212, 0.4)" }}
            className="relative w-full max-w-md h-110 rounded-2xl bg-slate-900/60 border border-slate-800/80 p-4 backdrop-blur-md shadow-2xl flex flex-col justify-between overflow-hidden group transition-all duration-500"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 z-20">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2 py-0.5 rounded">
                60 FPS
              </span>
            </div>

            <div className="relative w-full h-full flex-1 my-2">
              <HeroCanvas />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800/50 text-[11px] font-mono text-slate-500 z-20">
              <span className="flex items-center gap-1">
                <Sparkles size={12} className="text-cyan-400" />
              </span>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      <div className="w-full h-4" />
    </>
  );
};
