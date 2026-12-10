type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ArrowUpRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} aria-hidden {...base}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const ArrowDown = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} aria-hidden {...base}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);
export const ArrowUp = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} aria-hidden {...base}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);
export const Plus = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} aria-hidden {...base}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const Check = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} aria-hidden {...base}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const Asterisk = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} aria-hidden fill="currentColor">
    <path d="M11 2h2v7.2l6.2-3.6 1 1.7-6.2 3.7 6.2 3.6-1 1.7L13 14.7V22h-2v-7.3l-6.2 3.6-1-1.7 6.2-3.6-6.2-3.7 1-1.7 6.2 3.6z" />
  </svg>
);
