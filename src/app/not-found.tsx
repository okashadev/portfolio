import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-start justify-center px-5 sm:px-10">
      <p className="label mb-6 text-dim">404</p>
      <h1 className="font-display text-[clamp(4rem,14vw,12rem)] leading-[0.85] tracking-[-0.03em]">
        Nothing <span className="italic text-ember">here</span>.
      </h1>
      <Link href="/" className="u-link mt-10 text-lg">
        Back to the portfolio
      </Link>
    </section>
  );
}
