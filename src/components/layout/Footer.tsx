"use client";

import React from "react";
import { motion } from "framer-motion";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#030712] text-white border-t border-slate-800/80 py-8 px-4 sm:px-6 font-sans relative">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3"
        >
          <span className="font-bold text-slate-100 tracking-tight text-sm sm:text-base">
            OKASHA HASHIM
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="text-xs font-mono text-cyan-400">
            Full-Stack &amp; Web Engineer
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xs font-mono text-slate-500"
        >
           All rights reserved. &copy; {currentYear}.
        </motion.div>

      </div>
    </footer>
  );
};