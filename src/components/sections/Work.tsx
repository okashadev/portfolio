"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useEffect, useState } from "react";
import { projects, type Project } from "@/lib/site";
import { FadeUp, MaskReveal } from "@/components/ui/Reveal";
import { ArrowUpRight, Plus } from "@/components/ui/Icons";
import { ProjectArt } from "@/components/ui/ProjectArt";

export function Work() {
  const [open, setOpen] = useState<string | null>(projects[0].id);
  const [hover, setHover] = useState<string | null>(null);
  const reduce = useReducedMotion();

  // cursor-following preview (mouse only)
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });
  const vx = useVelocity(sx);
  const tilt = useTransform(vx, [-1500, 0, 1500], [-9, 0, 9], { clamp: true });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  const previewId = hover && hover !== open ? hover : null;

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative z-10 -mt-px rounded-t-[2rem] bg-ink px-5 pb-28 pt-24 text-paper sm:rounded-t-[3rem] sm:px-10 sm:pb-40 sm:pt-36"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="mb-16 flex flex-col justify-between gap-8 sm:mb-24 md:flex-row md:items-end">
          <div>
            <FadeUp>
              <p className="label mb-6 text-dim-ink">(01) — Selected work</p>
            </FadeUp>
            <h2 id="work-title" className="font-display text-[clamp(3.6rem,10.5vw,10rem)] leading-[0.88] tracking-[-0.03em]">
              <MaskReveal>Things I’ve</MaskReveal>
              <MaskReveal delay={0.1}>
                <span className="italic text-ember">built</span> &amp; shipped
              </MaskReveal>
            </h2>
          </div>
          <FadeUp delay={0.2} className="max-w-sm">
            <p className="text-dim-ink">
              Two projects I built end-to-end, and two team projects I contributed to across the stack.
            </p>
          </FadeUp>
        </div>

        <ol className="border-b border-[var(--line-on-ink)]">
          {projects.map((p) => (
            <ProjectRow
              key={p.id}
              project={p}
              isOpen={open === p.id}
              onToggle={() => setOpen(open === p.id ? null : p.id)}
              onHover={(on) => setHover(on ? p.id : null)}
              reduce={!!reduce}
            />
          ))}
        </ol>
      </div>

      {/* floating preview — desktop pointer only */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[15rem] w-[24rem] [@media(hover:hover)]:block"
        style={{ x: sx, y: sy }}
      >
        <motion.div
          className="-translate-y-1/2 translate-x-10 overflow-hidden rounded-md border border-[var(--line-on-ink)] bg-paper-2 shadow-2xl"
          style={{ rotate: tilt, width: "100%", height: "100%" }}
          animate={{ scale: previewId ? 1 : 0.6, opacity: previewId ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <AnimatePresence mode="popLayout">
            {previewId && (
              <motion.div
                key={previewId}
                className="absolute inset-0"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <Preview project={projects.find((p) => p.id === previewId)!} sizes="384px" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Preview({ project, sizes }: { project: Project; sizes: string }) {
  if (project.image) {
    return (
      <Image
        src={project.image.src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover object-top"
      />
    );
  }
  return project.art ? <ProjectArt kind={project.art} /> : null;
}

function ProjectRow({
  project: p,
  isOpen,
  onToggle,
  onHover,
  reduce,
}: {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
  onHover: (on: boolean) => void;
  reduce: boolean;
}) {
  const panelId = `project-${p.id}`;

  return (
    <li className="border-t border-[var(--line-on-ink)]">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          data-cursor={isOpen ? undefined : "Open"}
          onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
          onPointerLeave={() => onHover(false)}
          className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-7 text-left sm:grid-cols-[5rem_1fr_16rem_3rem] sm:py-10"
        >
          <span className="label self-start pt-3 text-dim-ink sm:pt-5">{p.index}</span>
          <span
            className={`font-display text-[clamp(2.6rem,7.2vw,6.8rem)] leading-[0.95] tracking-[-0.02em] transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-3 group-hover:italic ${
              isOpen ? "italic" : ""
            }`}
          >
            {p.title}
          </span>
          <span className="label hidden text-dim-ink sm:block">{p.kind}</span>
          <span className="flex justify-end">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-on-ink)] text-lg transition-all duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-ink ${
                isOpen ? "rotate-45 border-ember bg-ember text-ink" : ""
              }`}
            >
              <Plus />
            </span>
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`${p.title} details`}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-10 pb-14 sm:pl-[5rem] lg:grid-cols-12 lg:gap-14">
              <div className="flex flex-col justify-between gap-10 lg:col-span-5">
                <div>
                  <p className="label mb-5 text-ember sm:hidden">{p.kind}</p>
                  <p className="max-w-md text-lg leading-relaxed text-paper/90">{p.summary}</p>
                  <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies used">
                    {p.stack.map((t) => (
                      <li key={t} className="label rounded-full border border-[var(--line-on-ink)] px-3.5 py-2 text-dim-ink">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {p.links ? (
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                    {p.links.live && (
                      <a
                        href={p.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/l inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ember"
                      >
                        {p.links.liveLabel ?? "Live demo"}
                        <ArrowUpRight className="text-base transition-transform duration-500 group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                      </a>
                    )}
                    {p.links.source && (
                      <a
                        href={p.links.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="u-link inline-flex items-center gap-1.5 text-sm"
                      >
                        Source on GitHub <ArrowUpRight />
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="label text-dim-ink">{p.note}</p>
                )}
              </div>

              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-[var(--line-on-ink)] bg-paper-2">
                  {p.image ? (
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width: 1024px) 55vw, 92vw"
                      className="object-cover object-top"
                    />
                  ) : p.art ? (
                    <ProjectArt kind={p.art} />
                  ) : null}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
