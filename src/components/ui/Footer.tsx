import { person } from "@/lib/site";
import { Clock } from "./Clock";
import { ArrowUp } from "./Icons";

export function Footer() {
  return (
    <footer className="mt-16 flex flex-col gap-4 border-t border-(--line-on-ink) pt-6 text-dim-ink sm:mt-24 sm:flex-row sm:items-center sm:justify-between">
      <p className="label">
        © {new Date().getFullYear()} {person.name}
      </p>
      <Clock className="label" />
      <a
        href="#top"
        className="label group inline-flex items-center gap-2 transition-colors hover:text-paper"
      >
        Back to top{" "}
        <ArrowUp className="text-sm transition-transform duration-500 group-hover:-translate-y-1" />
      </a>
    </footer>
  );
}
