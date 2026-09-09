"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Database,
  Truck,
  Layers,
} from "lucide-react";
import Image from "next/image";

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
      "Developed a full-stack Expense Tracker application enabling users to manage expenses through category-based tracking and CRUD operations. Built an interactive dashboard with monthly spending analytics and integrated Gemini API for automated monthly expense insights.",
    techStack: [
      "Laravel",
      "PHP",
      "MySQL",
      "Tailwind CSS",
      "JavaScript",
      "Gemini API",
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
      className="w-full bg-[#030712] text-white py-12 sm:py-20 px-4 sm:px-6 relative overflow-hidden font-sans"
    >
      <div className="absolute top-1/3 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-3 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              WORK
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-100">
            Featured Projects &amp; Contributions.
          </h2>
          <p className="text-slate-400 text-xs sm:text-base max-w-2xl">
            Full-stack web applications, API integrations, interactive
            marketplaces, and production backend services.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-6 sm:space-y-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -4, borderColor: "rgba(51, 65, 85, 0.9)" }}
              className="group relative rounded-2xl bg-slate-900/40 border border-slate-800/80 p-5 sm:p-8 backdrop-blur-md transition-all duration-300 shadow-xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/20 to-transparent group-hover:via-cyan-500/50 transition duration-500" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
                {/* Content Side */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span
                        className={`text-[10px] sm:text-xs font-mono font-semibold px-2.5 py-1 rounded-md border ${project.badgeColor}`}
                      >
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {project.version}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-2xl font-bold text-slate-100 group-hover:text-cyan-300 transition duration-300">
                      {project.title}
                    </h3>

                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] sm:text-[11px] font-mono text-slate-400 bg-slate-800/50 border border-slate-800 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.hasLinks && (
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {project.primaryBtnText && (
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={project.primaryBtnHref || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg font-semibold text-xs sm:text-sm transition shadow-[0_0_15px_rgba(34,211,238,0.2)]"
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
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 sm:gap-2 text-slate-400 hover:text-white px-2.5 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition"
                        >
                          {project.secondaryBtnText} <ExternalLink size={14} />
                        </motion.a>
                      )}
                    </div>
                  )}
                </div>

                {/* Preview Container Side */}
                <div className="lg:col-span-6 flex justify-center w-full items-center">
                  <div className="w-full min-h-70 sm:min-h-80 rounded-xl bg-[#090d16] border border-slate-800/80 p-3 sm:p-4 relative overflow-hidden flex flex-col justify-center items-center group-hover:border-slate-700 transition duration-300 shadow-2xl">
                    {project.previewType === "inkly" && (
                      <div className="w-full h-full min-h-60 sm:min-h-75 rounded-lg overflow-hidden border border-slate-800/60 relative group-hover:border-slate-700 transition">
                        <Image
                          src="/img/inkly_home_screen.png"
                          fill
                          alt="Inkly Home Screen"
                          sizes="(max-width: 768px) 100vw, 600px"
                          className="object-contain object-center"
                          priority
                        />
                      </div>
                    )}

                    {project.previewType === "expense" && (
                      <div className="w-full h-full min-h-55 sm:min-h-70 rounded-lg overflow-hidden border border-slate-800/60 relative group-hover:border-slate-700 transition">
                        <Image
                          src="/img/expense_tracker_dashboard.png"
                          fill
                          alt="Expense Tracker Dashboard"
                          sizes="(max-width: 768px) 100vw, 600px"
                          className="object-contain object-center"
                          priority
                        />
                      </div>
                    )}

                    {project.previewType === "artabia" && (
                      <div className="w-full h-full flex flex-col justify-between text-xs font-sans space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                          <div className="flex items-center gap-1.5">
                            <Layers size={14} className="text-amber-400" />
                            <span className="font-semibold text-slate-200 text-xs">
                              Art Marketplace Portal
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-amber-400 bg-amber-950/60 border border-amber-800/40 px-2 py-0.5 rounded">
                            Multi-App
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 sm:p-3 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-[10px] font-bold">
                                ART
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-slate-200">
                                  Artist Showcase UI
                                </p>
                                <p className="text-[10px] text-slate-400">
                                  Next.js Frontend Client
                                </p>
                              </div>
                            </div>
                            <span className="text-[10px] text-cyan-400 font-mono">
                              SSR Active
                            </span>
                          </div>

                          <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 sm:p-3 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                                <Database size={14} />
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-slate-200">
                                  Admin &amp; Bidding Engine
                                </p>
                                <p className="text-[10px] text-slate-400">
                                  Laravel REST API Backend
                                </p>
                              </div>
                            </div>
                            <span className="text-[10px] text-amber-400 font-mono">
                              MySQL API
                            </span>
                          </div>
                        </div>

                        <div className="bg-slate-900/60 border border-slate-800 p-2.5 rounded-md text-[11px] text-slate-400 flex justify-between items-center">
                          <span>Artwork Listings &amp; Bids</span>
                          <span className="text-amber-400 font-mono text-[10px]">
                            Connected
                          </span>
                        </div>
                      </div>
                    )}

                    {project.previewType === "logistics" && (
                      <div className="w-full h-full flex flex-col justify-between text-xs font-sans space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                          <div className="flex items-center gap-1.5">
                            <Truck size={14} className="text-emerald-400" />
                            <span className="font-semibold text-slate-200 text-xs">
                              Fleet &amp; Tracking API
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded">
                            Mobile Backplane
                          </span>
                        </div>

                        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-3 space-y-2.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400">
                              Shipment #TRK-9821
                            </span>
                            <span className="text-emerald-400 font-medium bg-emerald-950/50 px-2 py-0.5 rounded text-[10px]">
                              In Transit
                            </span>
                          </div>
                          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div className="bg-emerald-400 h-full w-[70%]" />
                          </div>
                          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                            <span>Origin: Warehouse A</span>
                            <span>Destination: Hub B</span>
                          </div>
                        </div>

                        <div className="bg-slate-900/60 border border-slate-800 p-2.5 rounded-md text-xs text-slate-300 space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-[11px]">
                              Mobile API Endpoints
                            </span>
                            <span className="text-emerald-400 font-mono text-[10px]">
                              200 OK
                            </span>
                          </div>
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