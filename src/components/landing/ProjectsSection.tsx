"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Code2,
  BarChart2,
  Database,
  Truck,
} from "lucide-react";

interface Project {
  id: string;
  category: string;
  version: string;
  title: string;
  description: string;
  techStack: string[];
  primaryBtnText?: string;
  primaryBtnHref?: string;
  secondaryBtnText?: string;
  secondaryBtnHref?: string;
  badgeColor: string;
  previewType: "inkly" | "expense" | "artabia" | "logistics";
  hasLinks: boolean;
}

const projects: Project[] = [
  {
    id: "inkly",
    category: "FULL-STACK BLOGGING PLATFORM",
    version: "v1.0.0",
    title: "Inkly — Full-Stack Blogging Platform",
    description:
      "Designed and built a full-stack blogging web application featuring custom post management, bookmarking, dynamic author profiles, and interactive like/follow systems. Built responsive UI components and deployed on Vercel with automated CI/CD pipelines.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma ORM",
      "PostgreSQL",
      "Vercel",
    ],
    primaryBtnText: "Live Demo",
    primaryBtnHref: "https://inkly-ecru.vercel.app/",
    secondaryBtnText: "GitHub Repo",
    secondaryBtnHref: "https://github.com/okashadev/Inkly",
    badgeColor: "text-cyan-400 bg-cyan-950/60 border-cyan-800/50",
    previewType: "inkly",
    hasLinks: true,
  },
  {
    id: "expense-tracker",
    category: "PERSONAL FINANCE MANAGEMENT",
    version: "v1.2.0",
    title: "Expense Tracker — Personal Finance Management System",
    description:
      "Developed a full-stack Expense Tracker application enabling users to manage expenses through category-based tracking and CRUD operations. Built an interactive dashboard with monthly spending analytics and integrated Gemini AI for monthly expense insights.",
    techStack: [
      "Laravel",
      "PHP",
      "MySQL",
      "Tailwind CSS",
      "JavaScript",
      "Gemini AI",
    ],
    primaryBtnText: "View Project",
    primaryBtnHref: "https://expensetracker.alwaysdata.net",
    secondaryBtnText: "Source Code",
    secondaryBtnHref: "https://github.com/okashadev/expense_tracker",
    badgeColor: "text-purple-400 bg-purple-950/60 border-purple-800/50",
    previewType: "expense",
    hasLinks: true,
  },
  {
    id: "artabia",
    category: "ART MARKETPLACE PLATFORM",
    version: "v1.0.0",
    title: "Artabia — Art Marketplace Platform",
    description:
      "Contributed to the Artabia project, collaborating on both backend and frontend development. Worked with Laravel for the backend and admin panel, and Next.js for user and artist interfaces with efficient API integrations.",
    techStack: ["Laravel", "Next.js", "React", "RESTful APIs", "MySQL"],
    badgeColor: "text-amber-400 bg-amber-950/60 border-amber-800/50",
    previewType: "artabia",
    hasLinks: false,
  },
  {
    id: "logistics",
    category: "TRANSPORTATION & LOGISTICS",
    version: "v1.1.0",
    title: "Logistics — Transportation Website & Mobile API Backplane",
    description:
      "Contributed to the Logistics transportation platform built with Laravel. Worked on frontend/backend functionality and developed/modified RESTful APIs for the mobile application to enhance performance.",
    techStack: ["Laravel", "PHP", "RESTful APIs", "MySQL", "JavaScript"],
    badgeColor: "text-emerald-400 bg-emerald-950/60 border-emerald-800/50",
    previewType: "logistics",
    hasLinks: false,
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

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="w-full bg-[#030712] text-white py-20 px-6 relative overflow-hidden font-sans"
    >
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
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
              WORK
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100">
            Featured Projects &amp; Contributions.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Full-stack web applications, AI integrations, interactive
            marketplaces, and production backend services.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -4, borderColor: "rgba(51, 65, 85, 0.9)" }}
              className="group relative rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 sm:p-8 backdrop-blur-md transition-all duration-300 shadow-xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/20 to-transparent group-hover:via-cyan-500/50 transition duration-500" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[10px] sm:text-xs font-mono font-semibold px-2.5 py-1 rounded-md border ${project.badgeColor}`}
                    >
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {project.version}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-cyan-300 transition duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono text-slate-400 bg-slate-800/50 border border-slate-800 px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>


                  {project.hasLinks && (
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      {project.primaryBtnText && (
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={project.primaryBtnHref || "#"}
                          target="_blank"
                          className="flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-4 py-2.5 rounded-lg font-semibold text-xs sm:text-sm transition shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                        >
                          {project.primaryBtnText} <ArrowUpRight size={15} />
                        </motion.a>
                      )}

                      {project.secondaryBtnText && (
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={project.secondaryBtnHref || "#"}
                          target="_blank"
                          className="flex items-center gap-2 text-slate-400 hover:text-white px-3 py-2.5 text-xs sm:text-sm font-medium transition"
                        >
                          {project.secondaryBtnText} <ExternalLink size={14} />
                        </motion.a>
                      )}
                    </div>
                  )}
                </div>

                {/* Right Side: Graphic Visual Previews */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-full h-56 sm:h-64 rounded-xl bg-slate-950/80 border border-slate-800 p-4 relative overflow-hidden flex flex-col justify-between group-hover:border-slate-700 transition duration-300">
                    {/* Visual 1: Inkly Code/Database Window */}
                    {project.previewType === "inkly" && (
                      <div className="font-mono text-xs space-y-2 h-full flex flex-col justify-between">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <Code2 size={13} className="text-cyan-400" />{" "}
                            schema.prisma
                          </span>
                          <span className="text-cyan-400">POSTGRESQL</span>
                        </div>
                        <div className="space-y-1 text-[11px] leading-relaxed text-slate-300 overflow-hidden">
                          <p>
                            <span className="text-purple-400">model</span>{" "}
                            <span className="text-blue-400">Post</span> &#123;
                          </p>
                          <p className="pl-4">
                            id{" "}
                            <span className="text-slate-500">
                              String @id @default(uuid())
                            </span>
                          </p>
                          <p className="pl-4">
                            title <span className="text-slate-500">String</span>
                          </p>
                          <p className="pl-4">
                            author{" "}
                            <span className="text-cyan-300">
                              User @relation(...)
                            </span>
                          </p>
                          <p className="pl-4">
                            bookmarks{" "}
                            <span className="text-purple-300">Bookmark[]</span>
                          </p>
                          <p className="pl-4">
                            likes{" "}
                            <span className="text-emerald-300">Like[]</span>
                          </p>
                          <p>&#125;</p>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-2 rounded text-[10px] text-cyan-400 truncate">
                          ✓ Deployed to Vercel (CI/CD Pipeline)
                        </div>
                      </div>
                    )}

                    {/* Visual 2: Expense Tracker Dashboard / Analytics */}
                    {project.previewType === "expense" && (
                      <div className="h-full flex flex-col justify-between font-mono">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <BarChart2 size={13} className="text-purple-400" />{" "}
                            Monthly Analytics
                          </span>
                          <span className="text-purple-400 bg-purple-950/60 px-1.5 py-0.5 rounded border border-purple-800/50">
                            Gemini AI Active
                          </span>
                        </div>
                        <div className="flex items-end justify-between h-28 pt-4 px-2">
                          {[40, 65, 30, 85, 50, 70, 95].map((height, i) => (
                            <div
                              key={i}
                              className="flex flex-col items-center gap-2 flex-1"
                            >
                              <motion.div
                                initial={{ height: 0 }}
                                whileInView={{ height: `${height}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className={`w-full max-w-7 rounded-t ${
                                  i >= 5
                                    ? "bg-linear-to-t from-purple-500 to-cyan-400"
                                    : "bg-slate-800"
                                }`}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-2 rounded text-[10px] text-slate-300 truncate">
                          <span className="text-purple-400">AI Summary:</span>{" "}
                          Monthly spend down by 14%
                        </div>
                      </div>
                    )}

                    {/* Visual 3: Artabia Marketplace Architecture */}
                    {project.previewType === "artabia" && (
                      <div className="h-full flex flex-col justify-between font-mono">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <Database size={13} className="text-amber-400" />{" "}
                            Multi-App Architecture
                          </span>
                          <span className="text-amber-400">
                            LARAVEL + NEXT.JS
                          </span>
                        </div>
                        <div className="space-y-2 py-2">
                          <div className="p-2 bg-slate-900 rounded border border-slate-800 text-[11px] flex justify-between items-center">
                            <span className="text-slate-300">
                              User / Artist Portal
                            </span>
                            <span className="text-cyan-400 text-[10px]">
                              Next.js Frontend
                            </span>
                          </div>
                          <div className="p-2 bg-slate-900 rounded border border-slate-800 text-[11px] flex justify-between items-center">
                            <span className="text-slate-300">
                              Admin Panel &amp; APIs
                            </span>
                            <span className="text-amber-400 text-[10px]">
                              Laravel Backend
                            </span>
                          </div>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-2 rounded text-[10px] text-slate-400 truncate">
                          RESTful API Integration Syncing Artworks &amp; Bids
                        </div>
                      </div>
                    )}

                    {/* Visual 4: Logistics Platform & APIs */}
                    {project.previewType === "logistics" && (
                      <div className="h-full flex flex-col justify-between font-mono">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <Truck size={13} className="text-emerald-400" />{" "}
                            Fleet &amp; Mobile API
                          </span>
                          <span className="text-emerald-400">
                            RESTful Endpoints
                          </span>
                        </div>
                        <div className="space-y-1.5 text-[11px] text-slate-300">
                          <div className="flex items-center justify-between bg-slate-900 p-1.5 rounded border border-slate-800">
                            <span className="text-emerald-400 font-bold">
                              GET
                            </span>
                            <span className="text-slate-400 text-[10px]">
                              /api/v1/shipments/track
                            </span>
                          </div>
                          <div className="flex items-center justify-between bg-slate-900 p-1.5 rounded border border-slate-800">
                            <span className="text-blue-400 font-bold">
                              POST
                            </span>
                            <span className="text-slate-400 text-[10px]">
                              /api/v1/driver/status
                            </span>
                          </div>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-2 rounded text-[10px] text-emerald-400 truncate">
                          ✓ High-Performance Mobile Backplane Active
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
