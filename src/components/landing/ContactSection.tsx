"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  MessageSquareCode,
  Copy,
  Check,
  Download,
  MessageCircle,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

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

  const phoneNumber = "923253659353";
  const whatsappMessage = encodeURIComponent(
    "Hi Okasha, I came across your portfolio and would like to get in touch!",
  );
  const githubUrl = "https://github.com/okashadev";
  const linkedinUrl = "https://linkedin.com/in/okasha-hashim-bb22832a3/";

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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 sm:w-150 h-96 sm:h-87.5 bg-cyan-500/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative rounded-3xl bg-slate-900/40 border border-slate-800/80 p-6 sm:p-12 md:p-16 backdrop-blur-xl text-center space-y-8 shadow-2xl overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-400/40 to-transparent" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/50">
            <MessageSquareCode className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-100 max-w-3xl mx-auto leading-[1.15]">
            Let&apos;s turn your vision into a{" "}
            <span className="bg-linear-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">
              scalable reality
            </span>
            .
          </h2>

          <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Looking for a Full-Stack Engineer to build robust web applications,
            engineer seamless APIs, or optimize your database infrastructure?
            Reach out to discuss your technical needs.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 max-w-2xl mx-auto">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-1/2 flex items-center justify-center gap-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-semibold px-5 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCopyEmail}
              className="w-full sm:w-1/2 flex items-center justify-center gap-2.5 bg-linear-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 text-slate-950 font-semibold px-5 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-[0_0_25px_rgba(34,211,238,0.25)]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-slate-950" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-950" />
                  <span>Copy Email</span>
                </>
              )}
            </motion.button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="/okasha_hashim_resume.pdf"
              download
              className="flex items-center justify-center gap-2 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-medium px-5 py-2.5 rounded-xl text-xs sm:text-sm transition duration-200 shadow-lg"
            >
              <Download className="w-4 h-4 text-slate-400" />
              <span>Resume (PDF)</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-medium px-5 py-2.5 rounded-xl text-xs sm:text-sm transition duration-200 shadow-lg"
            >
              <FaGithub className="w-4 h-4 text-slate-400" />
              <span>GitHub</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-medium px-5 py-2.5 rounded-xl text-xs sm:text-sm transition duration-200 shadow-lg"
            >
              <FaLinkedinIn className="w-4 h-4 text-cyan-400" />
              <span>LinkedIn</span>
            </motion.a>
          </div>

          <div className="pt-4 flex items-center justify-center gap-2 text-xs font-mono text-slate-500">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Average response time: &lt; 2 hours</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
