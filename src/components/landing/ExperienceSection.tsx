"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { MapPin, Building2, CheckCircle2 } from "lucide-react";

interface RoleItem {
  id: string;
  title: string;
  period: string;
  duration: string;
  skills: string[];
  bulletPoints?: string[];
}

interface CompanyExperience {
  company: string;
  employmentType: string;
  totalDuration: string;
  location: string;
  locationType: string;
  roles: RoleItem[];
}

const companyData: CompanyExperience = {
  company: "iPlexSoft",
  employmentType: "Full-time",
  totalDuration: "1 yr 3 mos",
  location: "Karachi, Sindh, Pakistan",
  locationType: "On-site",
  roles: [
    {
      id: "web-developer",
      title: "Web Developer",
      period: "May 2024 — Jan 2025",
      duration: "9 mos",
      bulletPoints: [
        "Developed and maintained responsive web applications using Laravel, React.js, JavaScript, HTML, CSS, and Bootstrap.",
        "Built and integrated REST APIs for frontend and backend communication.",
        "Developed reusable frontend components and implemented responsive user interfaces.",
        "Worked with databases and backend business logic using Laravel and MySQL.",
        "Collaborated on web application development, debugging, and feature implementation.",
      ],
      skills: [
        "Laravel",
        "Next.js",
        "React.js",
        "JavaScript",
        "REST APIs",
        "MySQL",
        "Tailwind CSS",
      ],
    },
    {
      id: "frontend-developer",
      title: "Frontend Developer",
      period: "Nov 2023 — Apr 2024",
      duration: "6 mos",
      bulletPoints: [
        "Designed and implemented clean, responsive frontend layouts using HTML, CSS, JavaScript, and Bootstrap.",
        "Created reusable UI components in React.js and integrated them with backend services.",
      ],
      skills: [
        "Laravel Blade",
        "React.js",
        "JavaScript",
        "HTML5/CSS3",
        "Bootstrap",
        "Tailwind CSS",
      ],
    },
  ],
};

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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="w-full bg-[#030712] text-white py-16 px-4 sm:px-6 relative overflow-hidden font-sans"
    >
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 right-0 w-80 sm:w-96 h-80 sm:h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              EXPERIENCE
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            Work History &amp; Industry Roles
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
            Hands-on professional experience building web applications, crafting
            frontend interfaces, and implementing backend systems.
          </p>
        </motion.div>

        {/* Company Card Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-slate-900/40 border border-slate-800/80 p-5 sm:p-8 backdrop-blur-md shadow-xl space-y-8"
        >
          {/* Main Company Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-6">
            <div className="flex items-center gap-3.5">
              <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                  {companyData.company}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 mt-1 font-mono">
                  <span>{companyData.employmentType}</span>
                  <span>•</span>
                  <span>{companyData.totalDuration}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono self-start sm:self-auto bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>
                {companyData.location} ({companyData.locationType})
              </span>
            </div>
          </div>

          {/* Nested Roles Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-8"
          >
            {companyData.roles.map((role, idx) => (
              <motion.div
                key={role.id}
                variants={itemVariants}
                className="relative group"
              >
                {/* Timeline Bullet */}
                <div className="absolute -left-7.75 sm:-left-9.75 top-1.5 flex items-center justify-center">
                  <span
                    className={`w-3.5 h-3.5 rounded-full border-2 transition duration-300 ${
                      idx === 0
                        ? "bg-cyan-400 border-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.7)]"
                        : "bg-slate-950 border-slate-700 group-hover:border-cyan-400"
                    }`}
                  />
                </div>

                {/* Role Details */}
                <div className="space-y-3">
                  {/* Title & Duration */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                    <h4 className="text-base sm:text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition duration-200">
                      {role.title}
                    </h4>
                    <span className="text-xs font-mono text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded-md border border-slate-800/80 w-fit">
                      {role.period} · {role.duration}
                    </span>
                  </div>

                  {/* Bullet Points */}
                  {role.bulletPoints && (
                    <ul className="space-y-2 pt-1">
                      {role.bulletPoints.map((point, pointIdx) => (
                        <li
                          key={pointIdx}
                          className="flex items-start gap-2.5 text-slate-300 text-xs sm:text-sm leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400/90 shrink-0 mt-1" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
