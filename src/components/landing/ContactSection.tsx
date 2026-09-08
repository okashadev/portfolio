"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { MessageSquareCode, Copy, Check, Download } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = "ukashahashim231@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#030712] text-white py-20 lg:py-32 px-6 relative overflow-hidden font-sans"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-87.5 bg-cyan-500/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative rounded-3xl bg-slate-900/40 border border-slate-800/80 p-8 sm:p-14 md:p-16 backdrop-blur-xl text-center space-y-8 shadow-2xl overflow-hidden"
        >
          {/* Subtle Top Gradient Border Highlight */}
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-400/40 to-transparent" />

          {/* Terminal Section Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/50">
            <MessageSquareCode className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              05 // INITIATE DIALOGUE
            </span>
          </div>

          {/* Heading with Gradient Accent */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-100 max-w-3xl mx-auto leading-[1.15]">
            Let&apos;s build something{" "}
            <span className="bg-linear-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">
              exceptional
            </span>{" "}
            together.
          </h2>

          {/* Subtitle / Description */}
          <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Open to strategic advisory roles, staff engineering consultations,
            and select enterprise collaborations. Whether you require
            distributed architecture overhaul or product systems leadership,
            let&apos;s connect.
          </p>

          {/* Action Buttons Container (Schedule Button Removed) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {/* Copy Email Button (Primary Glowing Call-to-Action) */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCopyEmail}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-linear-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 text-slate-950 font-semibold px-6 py-3.5 rounded-xl text-sm transition duration-200 shadow-[0_0_25px_rgba(34,211,238,0.3)]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-slate-950" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-950" />
                  <span>Copy Email ({email})</span>
                </>
              )}
            </motion.button>

            {/* Download Resume Button */}
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="/okasha_hashim_resume.pdf"
              download
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-medium px-6 py-3.5 rounded-xl text-sm transition duration-200 shadow-lg"
            >
              <Download className="w-4 h-4 text-slate-400" />
              <span>Download Resume (PDF)</span>
            </motion.a>
          </div>

          {/* Response Time Status Indicator */}
          <div className="pt-2 flex items-center justify-center gap-2 text-xs font-mono text-slate-500">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Average response time: &lt; 24 hours</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
