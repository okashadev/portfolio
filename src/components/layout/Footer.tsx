"use client";

import React from "react";
import { motion } from "framer-motion";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#030712] text-white border-t border-slate-800/80 py-8 px-6 font-sans relative">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        
        {/* Left Side: Brand Name & Tagline */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3"
        >
          <span className="font-bold text-slate-100 tracking-tight text-sm sm:text-base">
            Alex Rivera
          </span>
          <span className="text-xs font-mono text-cyan-400/90">
            Crafting high-scale distributed systems
          </span>
        </motion.div>

        {/* Right Side: Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xs font-mono text-slate-500"
        >
          &copy; {currentYear} Alex Rivera. Engineered with precision.
        </motion.div>

      </div>
    </footer>
  );
};