"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Briefcase, MapPin, Calendar, Building2 } from "lucide-react";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent: boolean;
  description: string;
}

const experiences: ExperienceItem[] = [
  {
    id: "horizon-labs",
    role: "Principal Systems Architect",
    company: "Horizon Labs",
    location: "San Francisco, CA (Hybrid)",
    period: "2022 — Present",
    isCurrent: true,
    description:
      "Spearheading global cloud platform modernization, micro-frontend module federation across 18 product teams, and latency reduction initiatives cutting cross-region ingress roundtrips by 44%. Directly mentoring 8 Staff and Senior engineers.",
  },
  {
    id: "veloce-tech",
    role: "Senior Staff Engineer",
    company: "Veloce Tech",
    location: "New York, NY",
    period: "2020 — 2022",
    isCurrent: false,
    description:
      "Architected high-volume distributed ingestion pipelines processing over 3.2 billion events daily. Introduced Rust core microservices to replace bottlenecked Node.js workers, reducing server compute footprint by 62%.",
  },
  {
    id: "pulse-systems",
    role: "Full-Stack Tech Lead",
    company: "Pulse Systems",
    location: "Austin, TX",
    period: "2018 — 2020",
    isCurrent: false,
    description:
      "Built flagship enterprise analytics dashboards, unified GraphQL gateway layer, and shared component system. Established CI/CD release cycles from bi-weekly down to automated continuous deployments.",
  },
  {
    id: "apex-software",
    role: "Software Engineer",
    company: "Apex Software",
    location: "Seattle, WA",
    period: "2016 — 2018",
    isCurrent: false,
    description:
      "Engineered RESTful web services, database partitioning strategies for PostgreSQL, and integration testing frameworks. Contributed heavily to internal developer tooling and observability automation.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="w-full bg-[#030712] text-white py-20 lg:py-32 px-6 relative overflow-hidden font-sans"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              04 // JOURNEY
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100">
            Professional trajectory &amp; key milestones.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            A timeline of shipping core foundational systems and driving organizational impact.
          </p>
        </motion.div>

        {/* Timeline Items Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative pl-6 sm:pl-10 border-l border-slate-800 space-y-8 sm:space-y-10"
        >
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className="relative group"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute -left-7.75 sm:-left-11.75 top-1.5 flex items-center justify-center">
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 transition duration-300 ${
                    exp.isCurrent
                      ? "bg-cyan-400 border-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                      : "bg-slate-950 border-slate-700 group-hover:border-cyan-400 group-hover:bg-slate-900"
                  }`}
                />
              </div>

              {/* Experience Card */}
              <motion.div
                whileHover={{ y: -3, borderColor: "rgba(51, 65, 85, 0.9)" }}
                className="rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 sm:p-8 backdrop-blur-md transition duration-300 shadow-xl space-y-4 relative overflow-hidden"
              >
                {/* Subtle Top Border Glow Line */}
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/20 to-transparent group-hover:via-cyan-500/50 transition duration-500" />

                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition duration-300">
                      {exp.role}{" "}
                      <span className="text-cyan-400">@ {exp.company}</span>
                    </h3>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Period Badge */}
                  <div className="flex items-center gap-1.5 self-start sm:self-auto">
                    <span
                      className={`text-xs font-mono font-medium px-3 py-1 rounded-full border ${
                        exp.isCurrent
                          ? "bg-cyan-950/80 border-cyan-800/60 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                          : "bg-slate-950 border-slate-800 text-slate-400"
                      }`}
                    >
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Role Description */}
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};