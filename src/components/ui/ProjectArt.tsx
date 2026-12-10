/**
 * Drawn stand-ins for projects without public screenshots (client / team work).
 * Pure SVG in the site palette — no image weight, scales to any container.
 */
export function ProjectArt({ kind, className = "" }: { kind: "bazaar" | "route"; className?: string }) {
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={kind === "bazaar" ? "Abstract gallery wall illustration" : "Abstract delivery route illustration"}
      className={`h-full w-full ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="640" height="400" fill="#e2ddd1" />
      {kind === "bazaar" ? (
        <g fill="none" stroke="#131311" strokeWidth="1.5">
          <rect x="60" y="52" width="150" height="196" fill="#131311" />
          <rect x="228" y="52" width="110" height="110" />
          <rect x="228" y="180" width="110" height="140" fill="#e6522c" />
          <rect x="356" y="52" width="224" height="90" />
          <rect x="356" y="160" width="100" height="160" />
          <rect x="474" y="160" width="106" height="72" fill="#f4f0e7" />
          <rect x="474" y="250" width="106" height="70" />
          <rect x="60" y="266" width="150" height="54" fill="#f4f0e7" />
          <circle cx="135" cy="150" r="34" stroke="#f4f0e7" />
          <path d="M240 140 270 96l24 28 14-16 22 32" />
          <path d="M60 340h520" strokeDasharray="2 8" />
        </g>
      ) : (
        <g fill="none" stroke="#131311" strokeWidth="1.5">
          <path d="M0 300C90 300 110 210 200 210S300 300 380 250 470 120 560 140 640 100 640 100" strokeDasharray="3 9" />
          <path d="M0 330h640M0 70h640" opacity="0.25" />
          {[
            [200, 210],
            [380, 250],
            [560, 140],
          ].map(([cx, cy]) => (
            <g key={cx}>
              <circle cx={cx} cy={cy} r="22" fill="#e2ddd1" />
              <circle cx={cx} cy={cy} r="7" fill="#131311" />
            </g>
          ))}
          <rect x="52" y="262" width="64" height="40" fill="#131311" />
          <rect x="116" y="274" width="26" height="28" fill="#131311" />
          <circle cx="76" cy="306" r="8" fill="#e2ddd1" />
          <circle cx="128" cy="306" r="8" fill="#e2ddd1" />
          <circle cx="380" cy="250" r="34" stroke="#e6522c" />
          <rect x="500" y="48" width="100" height="36" fill="#e6522c" stroke="none" />
        </g>
      )}
    </svg>
  );
}
