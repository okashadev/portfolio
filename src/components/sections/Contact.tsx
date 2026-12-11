"use client";

import { useEffect, useRef, useState } from "react";
import { person, whatsappLink } from "@/lib/site";
import { FadeUp, MaskReveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { ArrowUpRight, Check } from "@/components/ui/Icons";
import { Footer } from "@/components/ui/Footer";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = person.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const pill =
    "group inline-flex items-center gap-2 rounded-full border border-[var(--line-on-ink)] px-4 py-2.5 text-sm transition-colors hover:border-paper hover:bg-paper hover:text-ink sm:px-5 sm:py-3";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative z-10 rounded-t-4xl bg-ink px-5 pb-8 pt-20 text-paper sm:rounded-t-[3rem] sm:px-10 sm:pt-28"
    >
      <div className="mx-auto max-w-[1800px]">
        <FadeUp>
          <p className="label mb-6 text-dim-ink sm:mb-8">(05) — Contact</p>
        </FadeUp>

        <div className="relative">
          <h2
            id="contact-title"
            className="font-display text-[clamp(2.7rem,8.5vw,8.5rem)] leading-[0.92] tracking-[-0.03em]"
          >
            <MaskReveal>Let’s build</MaskReveal>
            <MaskReveal delay={0.1}>
              something <span className="italic text-amber">good</span>.
            </MaskReveal>
          </h2>

          <div className="mt-8 flex justify-start lg:absolute lg:bottom-1 lg:right-4 lg:mt-0">
            <Magnetic strength={0.35}>
              <a
                href={`mailto:${person.email}`}
                data-cursor="Write"
                aria-label={`Write an email to ${person.name}`}
                className="flex h-24 w-24 items-center justify-center rounded-full bg-ember text-ink transition-transform duration-500 hover:scale-105 sm:h-36 sm:w-36"
              >
                <span className="flex flex-col items-center gap-1 text-center font-display text-xl leading-none sm:text-2xl">
                  Say hello
                  <ArrowUpRight className="text-xl sm:text-2xl" />
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <FadeUp className="mt-12 max-w-xl text-base leading-relaxed text-dim-ink sm:mt-16 sm:text-lg">
          <p>
            Looking for a full-stack developer for a web app, an API, or a
            database that needs untangling? Tell me what you’re building. I
            usually reply within two hours.
          </p>
        </FadeUp>

        <FadeUp
          delay={0.1}
          className="mt-8 border-t border-(--line-on-ink) pt-6 sm:mt-10 sm:pt-8"
        >
          <a
            href={`mailto:${person.email}`}
            className="u-link break-all font-display text-[clamp(1.35rem,3.6vw,3.25rem)] leading-tight"
          >
            {person.email}
          </a>

          <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
            <button type="button" onClick={copy} className={pill}>
              {copied ? <Check className="text-base text-ember" /> : null}
              {copied ? "Copied" : "Copy email"}
            </button>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={pill}
            >
              WhatsApp <ArrowUpRight />
            </a>
            <a href={person.resume} download className={pill}>
              Résumé (PDF)
            </a>
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className={pill}
            >
              GitHub <ArrowUpRight />
            </a>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={pill}
            >
              LinkedIn <ArrowUpRight />
            </a>
          </div>
          <p className="sr-only" role="status" aria-live="polite">
            {copied ? "Email address copied to clipboard" : ""}
          </p>
        </FadeUp>

        <Footer />
      </div>
    </section>
  );
}
