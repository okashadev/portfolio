"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<string>("/");
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const githubUrl = "https://github.com/okashadev";

  useEffect(() => {
    if (pathname !== "/") {
      setActiveTab(pathname);
    } else {
      setActiveTab("/");
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);

      if (window.location.pathname === "/") {
        const scrollPosition = window.scrollY + 120;

        for (const item of navItems) {
          const sectionId =
            item.href === "/" ? "home" : item.href.replace("/", "");
          const element = document.getElementById(sectionId);
          if (element) {
            const top = element.offsetTop;
            const height = element.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveTab(item.href);
              break;
            }
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 font-sans"
    >
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ease-out ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-[#030712]/80 backdrop-blur-md" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-800 to-transparent" />
      </div>

      <div
        className={`max-w-7xl mx-auto px-6 flex items-center justify-between relative z-10 transition-all duration-300 ease-out ${
          isScrolled ? "py-4" : "py-6"
        }`}
      >
        <a
          href="/"
          className="flex items-center gap-2 font-mono text-sm tracking-wider group cursor-pointer"
        >
          <span className="text-cyan-400 font-bold group-hover:rotate-12 transition-transform duration-300">
            &lt;/&gt;
          </span>
          <span className="font-bold text-slate-100 tracking-tight group-hover:text-cyan-300 transition-colors">
            OKASHA HASHIM
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1 bg-slate-900/70 border border-slate-800/80 backdrop-blur-md px-2 py-1.5 rounded-full text-xs text-slate-300 shadow-lg shadow-black/20">
          {navItems.map((item) => {
            const isActive = activeTab === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`relative px-4 py-1.5 rounded-full transition-colors duration-200 text-xs font-medium ${
                  isActive
                    ? "text-cyan-400"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-cyan-500/15 border border-cyan-500/30 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.15)]"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all duration-200 shadow-md"
          >
            <FaGithub className="w-4 h-4" />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="/okasha_hashim_resume.pdf"
            download
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-linear-to-r from-cyan-400 to-teal-400 text-slate-950 hover:from-cyan-300 hover:to-teal-300 transition-all duration-200 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </motion.a>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#030712]/95 border-b border-slate-800/80 backdrop-blur-2xl overflow-hidden px-6 py-6 relative z-10"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeTab === item.href
                      ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                      : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub Profile</span>
                </a>

                <a
                  href="/okasha_hashim_resume.pdf"
                  download
                  className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold rounded-xl bg-cyan-400 text-slate-950"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
