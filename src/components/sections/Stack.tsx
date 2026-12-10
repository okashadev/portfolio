import { stack } from "@/lib/site";
import { FadeUp, MaskReveal } from "@/components/ui/Reveal";

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="px-5 pb-28 sm:px-10 sm:pb-40">
      <div className="mx-auto max-w-[1800px]">
        <div className="mb-14 sm:mb-20">
          <FadeUp>
            <p className="label mb-6 text-dim">(03) — Stack</p>
          </FadeUp>
          <h2 id="stack-title" className="font-display text-[clamp(3.2rem,8.5vw,8rem)] leading-[0.9] tracking-[-0.03em]">
            <MaskReveal>Tools of the</MaskReveal>
            <MaskReveal delay={0.1}>
              <span className="italic">trade</span>
            </MaskReveal>
          </h2>
        </div>

        <div className="grid border-t border-[var(--line-on-paper)] lg:grid-cols-3">
          {stack.map((group, gi) => (
            <FadeUp
              key={group.title}
              delay={gi * 0.1}
              className="border-b border-[var(--line-on-paper)] py-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="mb-8 flex items-baseline justify-between">
                <span className="label text-dim">{group.index}</span>
                <span className="label text-dim">{group.note}</span>
              </div>
              <h3 className="mb-6 font-display text-5xl leading-none">{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center justify-between border-t border-[var(--line-on-paper)] py-3.5 transition-[padding] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:pl-3"
                  >
                    <span>{item}</span>
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 scale-0 rounded-full bg-ember transition-transform duration-500 group-hover:scale-100"
                    />
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
