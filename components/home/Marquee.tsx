"use client";
// The client logos at the foot of the opening, drifting right to left on a
// loop, as on kuix-wf2. Each is a placeholder mark (a hairline glyph) and the
// name, until the real SVG logos arrive. The row is drawn twice so the loop
// has no seam; the copy is hidden from screen readers. It stops on hover and
// stands still when the system asks for less motion.
import type { ReactNode } from "react";

export const marks: ReactNode[] = [
  <path key="0" d="M3 21 12 3l9 18zM12 12v9" />,
  <g key="1"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none" /></g>,
  <path key="2" d="M3 3h8v8H3zM13 13h8v8h-8zM13 3h8v8M3 13v8h8" />,
  <path key="3" d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />,
  <g key="4"><circle cx="9" cy="12" r="6" /><circle cx="15" cy="12" r="6" /></g>,
  <path key="5" d="M3 20 9 5l3 8 3-8 6 15" />,
  <g key="6"><path d="M4 4h16v16H4z" /><path d="M4 12h16M12 4v16" strokeDasharray="1.5 2.5" /></g>,
  <path key="7" d="M4 20V4h9a5 5 0 0 1 0 10H4M10 14l8 6" />,
];

export function Marquee({ names }: { names: string[] }) {
  const row = (copy: boolean) =>
    names.map((n, i) => (
      <span key={`${n}-${copy}`} className="marquee-item" aria-hidden={copy || undefined}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          {marks[i % marks.length]}
        </svg>
        {n}
      </span>
    ));
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
