"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { nav, person } from "@/lib/site";
import { useIntroReady } from "@/lib/ready";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Clock } from "./Clock";

const EASE = [0.76, 0, 0.24, 1] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const ready = useIntroReady();
  const scroll = useSmoothScroll();
  const wasOpen = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // lock page scroll + make the page inert while the menu is open
  useEffect(() => {
    const main = document.getElementById("main");
    if (open) {
      wasOpen.current = true;
      scroll.stop();
      main?.setAttribute("inert", "");
    } else if (wasOpen.current) {
      wasOpen.current = false;
      scroll.start();
      main?.removeAttribute("inert");
    }
  }, [open, scroll]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => scroll.scrollTo(href), 120);
  };

  return (
    <>
      <motion.header
        className="pointer-events-none absolute inset-x-0 top-0 z-[110] mix-blend-difference text-white"
        initial={{ y: -24, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <div className="mx-auto flex max-w-[1800px] items-start justify-between px-5 py-5 sm:px-10 sm:py-7">
          <a
            href="#top"
            aria-label={`${person.name} — back to top`}
            className="pointer-events-auto font-display text-[1.6rem] leading-none focus-visible:outline-white"
          >
            Okasha<span className="italic">&nbsp;Hashim</span>
          </a>

          <Clock className="label pointer-events-none hidden pt-1 md:block" />

          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="pointer-events-auto label group flex items-center gap-3 pt-1 focus-visible:outline-white"
          >
            <span className="relative block h-[1.3em] overflow-hidden leading-[1.3em]">
              <span className="block transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:-translate-y-full">
                {open ? "Close" : "Menu"}
              </span>
              <span
                aria-hidden
                className="absolute left-0 top-full block transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:-translate-y-full"
              >
                {open ? "Close" : "Menu"}
              </span>
            </span>
            <span className="relative block h-2.5 w-5">
              <span
                className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            data-lenis-prevent
            className="fixed inset-0 z-[100] overflow-y-auto bg-ink text-paper"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.8, ease: EASE } }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.7, ease: EASE } }}
          >
            <div className="mx-auto flex min-h-full max-w-[1800px] flex-col justify-between px-5 pb-8 pt-28 sm:px-10">
              <nav aria-label="Primary">
                <ul>
                  {nav.map((item, i) => (
                    <li key={item.href} className="overflow-hidden border-b border-[var(--line-on-ink)] first:border-t">
                      <motion.a
                        href={item.href}
                        onClick={(e) => go(e, item.href)}
                        className="group flex items-baseline gap-5 py-2 sm:gap-8 sm:py-3"
                        initial={{ y: "105%" }}
                        animate={{ y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.35 + i * 0.07 } }}
                        exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      >
                        <span className="label w-8 text-dim-ink transition-colors group-hover:text-ember">
                          0{i + 1}
                        </span>
                        <span className="font-display text-[clamp(2.8rem,min(10vw,11.5svh),8.5rem)] leading-[1.02] transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-4 group-hover:italic">
                          {item.label}
                        </span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-12 grid gap-8 sm:grid-cols-3">
                <div>
                  <p className="label mb-3 text-dim-ink">Say hello</p>
                  <a href={`mailto:${person.email}`} className="u-link break-all text-lg">
                    {person.email}
                  </a>
                </div>
                <div>
                  <p className="label mb-3 text-dim-ink">Elsewhere</p>
                  <p className="flex gap-6 text-lg">
                    <a href={person.github} target="_blank" rel="noopener noreferrer" className="u-link">
                      GitHub
                    </a>
                    <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="u-link">
                      LinkedIn
                    </a>
                  </p>
                </div>
                <div>
                  <p className="label mb-3 text-dim-ink">Local time</p>
                  <Clock className="text-lg" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
