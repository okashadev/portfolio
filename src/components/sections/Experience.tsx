import { experience } from "@/lib/site";
import { FadeUp, MaskReveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="px-5 pb-32 sm:px-10 sm:pb-48">
      <div className="mx-auto max-w-[1800px]">
        <div className="mb-14 sm:mb-20">
          <FadeUp>
            <p className="label mb-6 text-dim">(04) — Experience</p>
          </FadeUp>
          <h2 id="exp-title" className="font-display text-[clamp(3.2rem,8.5vw,8rem)] leading-[0.9] tracking-[-0.03em]">
            <MaskReveal>Where I’ve</MaskReveal>
            <MaskReveal delay={0.1}>
              <span className="italic">worked</span>
            </MaskReveal>
          </h2>
        </div>

        <div className="grid gap-12 border-t border-[var(--line-on-paper)] pt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h3 className="font-display text-6xl leading-none sm:text-7xl">{experience.company}</h3>
              <dl className="label mt-8 space-y-3 text-dim">
                <div className="flex gap-4">
                  <dt className="w-20 shrink-0">Type</dt>
                  <dd className="text-ink">{experience.type}</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-20 shrink-0">Where</dt>
                  <dd className="text-ink">{experience.place}</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-20 shrink-0">Total</dt>
                  <dd className="text-ink">{experience.total}</dd>
                </div>
              </dl>
            </div>
          </div>

          <ol className="lg:col-span-8">
            {experience.roles.map((role, i) => (
              <li key={role.title} className={i ? "mt-16 border-t border-[var(--line-on-paper)] pt-10 sm:mt-20" : ""}>
                <FadeUp>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-none">{role.title}</h3>
                    <p className="label text-dim">
                      {role.period} · {role.duration}
                    </p>
                  </div>
                  <ul className="mt-8 max-w-2xl space-y-3">
                    {role.points.map((pt) => (
                      <li key={pt} className="grid grid-cols-[1.5rem_1fr] leading-relaxed">
                        <span aria-hidden className="text-ember">
                          —
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-8 flex flex-wrap gap-2" aria-label={`Skills used as ${role.title}`}>
                    {role.tags.map((t) => (
                      <li key={t} className="label rounded-full border border-[var(--line-on-paper)] px-3.5 py-2 text-dim">
                        {t}
                      </li>
                    ))}
                  </ul>
                </FadeUp>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
