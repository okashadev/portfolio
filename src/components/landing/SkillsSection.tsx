"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Layout, Server, Database, CheckCircle2 } from "lucide-react";

interface SkillCategory {
  id: string;
  badgeNumber: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBg: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    badgeNumber: "01",
    title: "Frontend Development",
    subtitle: "User interfaces & responsive design",
    icon: <Layout className="w-5 h-5 text-purple-400" />,
    iconBg: "bg-purple-950/80 border-purple-800/50",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    badgeNumber: "02",
    title: "Backend Development",
    subtitle: "Server architecture & API design",
    icon: <Server className="w-5 h-5 text-cyan-400" />,
    iconBg: "bg-cyan-950/80 border-cyan-800/50",
    skills: ["PHP", "Laravel", "RESTful APIs", "MVC Architecture"],
  },
  {
    id: "database-tools",
    badgeNumber: "03",
    title: "Database & Tools",
    subtitle: "Data management & version control",
    icon: <Database className="w-5 h-5 text-teal-400" />,
    iconBg: "bg-teal-950/80 border-teal-800/50",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Prisma ORM",
      "Git",
      "GitHub",
      "Vercel",
    ],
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

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="w-full bg-[#030712] text-white py-20 px-6 relative overflow-hidden font-sans"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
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
              EXPERTISE
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100">
            Technical capabilities &amp; toolchain.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Technical skills directly aligned with building responsive frontend interfaces, robust backend APIs, and efficient database solutions.
          </p>
        </motion.div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={cardVariants}
              whileHover={{ y: -4, borderColor: "rgba(51, 65, 85, 0.9)" }}
              className="group relative rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 sm:p-8 backdrop-blur-md transition-all duration-300 shadow-xl flex flex-col justify-start overflow-hidden"
            >
              {/* Card Top Glow Accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/20 to-transparent group-hover:via-cyan-500/50 transition duration-500" />

              <div className="space-y-6">
                {/* Header Info */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`p-2.5 rounded-xl border ${category.iconBg} shadow-inner`}
                    >
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition duration-300">
                        {category.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-600">
                    {category.badgeNumber}
                  </span>
                </div>

                {/* Skills Pills List */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.04 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs sm:text-sm font-mono text-slate-300 hover:text-white hover:border-slate-700 hover:bg-slate-900 transition duration-200 cursor-default"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400/80" />
                      <span>{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};