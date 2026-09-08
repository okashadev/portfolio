"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight, ExternalLink, Code2, BarChart2, Palette } from "lucide-react";

interface Project {
  id: string;
  category: string;
  version: string;
  title: string;
  description: string;
  techStack: string[];
  primaryBtnText: string;
  primaryBtnHref: string;
  secondaryBtnText: string;
  secondaryBtnHref: string;
  badgeColor: string;
  previewType: "code" | "chart" | "palette";
}

const projects: Project[] = [
  {
    id: "nexus-edge",
    category: "SYSTEM INFRASTRUCTURE",
    version: "v2.4.0",
    title: "Nexus Edge — Distributed Event Streaming Broker",
    description:
      "High-throughput telemetry pipeline handling 2.5M msg/sec with sub-millisecond p99 latency. Implements custom Raft consensus state machine, zero-copy socket reads via eBPF kernel hooks, and end-to-end WebSockets fan-out backplanes.",
    techStack: ["Rust", "Apache Kafka", "Go", "eBPF", "WebSockets"],
    primaryBtnText: "View Architecture & Live Stats",
    primaryBtnHref: "#",
    secondaryBtnText: "GitHub Repository",
    secondaryBtnHref: "#",
    badgeColor: "text-cyan-400 bg-cyan-950/60 border-cyan-800/50",
    previewType: "code",
  },
  {
    id: "hyperion-cloud",
    category: "AUTONOMOUS CLOUD OPS",
    version: "v1.8.2",
    title: "Hyperion Cloud — AI-Powered Infrastructure Optimizer",
    description:
      "Autonomous Kubernetes workload right-sizing engine reducing cloud spend by 38% across enterprise clusters. Employs predictive Bayesian inference over Prometheus metrics to dynamically reschedule nodes with zero SLA impact.",
    techStack: ["Go", "Kubernetes Operator", "TypeScript", "Next.js", "Prometheus"],
    primaryBtnText: "Case Study",
    primaryBtnHref: "#",
    secondaryBtnText: "Source Code",
    secondaryBtnHref: "#",
    badgeColor: "text-purple-400 bg-purple-950/60 border-purple-800/50",
    previewType: "chart",
  },
  {
    id: "aura-ui",
    category: "DESIGN SYSTEM PLATFORM",
    version: "v3.1.0",
    title: "Aura UI — Headless Design System & Token Compiler",
    description:
      "Accessible, cross-platform UI foundation adopted by 180+ internal micro-frontends with automated Figma syncing. Generates framework-agnostic CSS variables, zero-runtime React wrappers, and strict WCAG AAA color contrast verification.",
    techStack: ["React 19", "Tailwind CSS", "TypeScript", "Turborepo", "Storybook"],
    primaryBtnText: "Documentation",
    primaryBtnHref: "#",
    secondaryBtnText: "Package Registry",
    secondaryBtnHref: "#",
    badgeColor: "text-amber-400 bg-amber-950/60 border-amber-800/50",
    previewType: "palette",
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
      className="w-full bg-[#030712] text-white py-20 lg:py-32 px-6 relative overflow-hidden font-sans"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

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
              02 // WORK
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100">
            Architectural case studies &amp; platforms.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Battle-tested open source tooling, mission-critical streaming brokers, and enterprise-grade UI compilers.
          </p>
        </motion.div>

        {/* Projects Cards List */}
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
              {/* Subtle Card Top Highlight Line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/20 to-transparent group-hover:via-cyan-500/50 transition duration-500" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Side: Content & Action Buttons */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Category & Version Pill */}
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

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={project.primaryBtnHref}
                      className="flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-4 py-2.5 rounded-lg font-semibold text-xs sm:text-sm transition shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                    >
                      {project.primaryBtnText} <ArrowUpRight size={15} />
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={project.secondaryBtnHref}
                      className="flex items-center gap-2 text-slate-400 hover:text-white px-3 py-2.5 text-xs sm:text-sm font-medium transition"
                    >
                      {project.secondaryBtnText} <ExternalLink size={14} />
                    </motion.a>
                  </div>
                </div>

                {/* Right Side: Graphic Visual Previews */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-full h-56 sm:h-64 rounded-xl bg-slate-950/80 border border-slate-800 p-4 relative overflow-hidden flex flex-col justify-between group-hover:border-slate-700 transition duration-300">
                    
                    {/* Visual 1: Terminal Code Window */}
                    {project.previewType === "code" && (
                      <div className="font-mono text-xs space-y-2 h-full flex flex-col justify-between">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <Code2 size={13} className="text-cyan-400" /> stream-broker.rs
                          </span>
                          <span>RUST // ASYNC</span>
                        </div>
                        <div className="space-y-1.5 text-[11px] leading-relaxed text-slate-300 overflow-hidden">
                          <p>
                            <span className="text-purple-400">async fn</span>{" "}
                            <span className="text-blue-400">process_partition_stream</span>() &#123;
                          </p>
                          <p className="pl-4 text-slate-500">// Zero-copy memory buffer</p>
                          <p className="pl-4">
                            <span className="text-purple-400">let</span> mut rx ={" "}
                            <span className="text-cyan-400">Socket::bind_ebpf</span>();
                          </p>
                          <p className="pl-4">
                            <span className="text-purple-400">while let</span> Some(event) = rx.next().await &#123;
                          </p>
                          <p className="pl-8 text-emerald-400">
                            raft_log.append_batch_zero_copy(event).await?;
                          </p>
                          <p className="pl-8 text-cyan-300">
                            update_peer_throughput_metric(msg.len());
                          </p>
                          <p className="pl-4">&#125;</p>
                          <p>&#125;</p>
                        </div>
                      </div>
                    )}

                    {/* Visual 2: Dashboard Chart Widget */}
                    {project.previewType === "chart" && (
                      <div className="h-full flex flex-col justify-between font-mono">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <BarChart2 size={13} className="text-purple-400" /> Cluster Savings Rate
                          </span>
                          <span className="text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800/50">
                            -38.4% AWS
                          </span>
                        </div>
                        {/* Animated Bar Chart */}
                        <div className="flex items-end justify-between h-32 pt-4 px-2">
                          {[35, 45, 30, 80, 55, 90, 100].map((height, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 flex-1">
                              <motion.div
                                initial={{ height: 0 }}
                                whileInView={{ height: `${height}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className={`w-full max-w-7 rounded-t ${
                                  i >= 5
                                    ? "bg-linear-to-t from-cyan-500 to-teal-300"
                                    : "bg-slate-800"
                                }`}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-800/60">
                          <span>Pre-Allocation Prior</span>
                          <span>Rescheduled Hours</span>
                        </div>
                      </div>
                    )}

                    {/* Visual 3: Color Token Registry */}
                    {project.previewType === "palette" && (
                      <div className="h-full flex flex-col justify-between font-mono">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1.5">
                            <Palette size={13} className="text-amber-400" /> Token Synced Registry
                          </span>
                          <span className="text-slate-400">180+ Apps</span>
                        </div>

                        {/* Swatches Grid */}
                        <div className="grid grid-cols-4 gap-2 py-3">
                          <div className="h-16 rounded-lg bg-cyan-400 p-2 flex flex-col justify-between text-[9px] font-bold text-slate-950 shadow-md">
                            <span>CYAN</span>
                            <span>#22D3EE</span>
                          </div>
                          <div className="h-16 rounded-lg bg-purple-600 p-2 flex flex-col justify-between text-[9px] font-bold text-white shadow-md">
                            <span>PURPLE</span>
                            <span>#9333EA</span>
                          </div>
                          <div className="h-16 rounded-lg bg-slate-800 p-2 flex flex-col justify-between text-[9px] font-bold text-slate-300 border border-slate-700">
                            <span>SLATE</span>
                            <span>#1E293B</span>
                          </div>
                          <div className="h-16 rounded-lg bg-amber-400 p-2 flex flex-col justify-between text-[9px] font-bold text-slate-950 shadow-md">
                            <span>AMBER</span>
                            <span>#FBBF24</span>
                          </div>
                        </div>

                        {/* Bottom Command */}
                        <div className="bg-slate-900 border border-slate-800 p-2 rounded text-[10px] text-slate-400 truncate">
                          <span className="text-cyan-400">npx</span> aura-ui journal/tokens --sync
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