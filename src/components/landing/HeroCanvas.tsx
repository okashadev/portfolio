"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Code2, Database, Cpu } from "lucide-react";

const codeSnippets = {
  nextjs: `// Next.js + React App
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const data = await prisma.project.findMany({
    include: { author: true, tags: true }
  });
  return Response.json({ status: 200, data });
}`,
  laravel: `<?php
// Laravel RESTful API
namespace App\\Http\\Controllers;

class ApiController extends Controller {
    public function index(): JsonResponse {
        $data = Post::with('category')->get();
        return response()->json([
            'status' => 'success',
            'data' => $data
        ]);
    }
}`
};

export const HeroCanvas: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"nextjs" | "laravel">("nextjs");

  return (
    <div className="w-full h-full flex flex-col justify-between font-mono text-xs select-none gap-3">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between bg-slate-950/80 p-2 rounded-xl border border-slate-800/80 gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            onClick={() => setActiveTab("nextjs")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] transition-all whitespace-nowrap ${
              activeTab === "nextjs"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            <Code2 size={12} />
            <span>app/api/route.ts</span>
          </button>
          <button
            onClick={() => setActiveTab("laravel")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] transition-all whitespace-nowrap ${
              activeTab === "laravel"
                ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            <Terminal size={12} />
            <span>ApiController.php</span>
          </button>
        </div>

        <div className="flex items-center gap-1 text-[9px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>BUILD SUCCESS</span>
        </div>
      </div>

      {/* Code Editor Window */}
      <div className="flex-1 min-h-47.5 sm:min-h-52.5 p-3 bg-slate-950/95 rounded-xl border border-slate-800/80 text-slate-300 font-mono relative overflow-hidden flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.pre
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="text-[10px] sm:text-[11px] leading-relaxed text-slate-300 overflow-x-auto whitespace-pre font-mono scrollbar-none"
          >
            <code>{codeSnippets[activeTab]}</code>
          </motion.pre>
        </AnimatePresence>
      </div>

      {/* Tech Stack Indicator Tags */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        <div className="flex items-center justify-center sm:justify-start gap-1 sm:gap-1.5 bg-slate-900/80 border border-slate-800/80 p-2 rounded-lg text-slate-400 text-[9px] sm:text-[10px]">
          <Cpu size={12} className="text-cyan-400 shrink-0" />
          <span className="truncate">Next.js / React</span>
        </div>
        <div className="flex items-center justify-center sm:justify-start gap-1 sm:gap-1.5 bg-slate-900/80 border border-slate-800/80 p-2 rounded-lg text-slate-400 text-[9px] sm:text-[10px]">
          <Terminal size={12} className="text-purple-400 shrink-0" />
          <span className="truncate">PHP / Laravel</span>
        </div>
        <div className="flex items-center justify-center sm:justify-start gap-1 sm:gap-1.5 bg-slate-900/80 border border-slate-800/80 p-2 rounded-lg text-slate-400 text-[9px] sm:text-[10px]">
          <Database size={12} className="text-emerald-400 shrink-0" />
          <span className="truncate">PostgreSQL / ORM</span>
        </div>
      </div>
    </div>
  );
};