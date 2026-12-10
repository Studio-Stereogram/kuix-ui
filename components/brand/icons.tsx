// Line icons in the manner of a technical diagram, the KUIX way of drawing
// an idea: 1px strokes in ink, secondary lines dotted and at half opacity,
// small filled or open square nodes, and a ground line. Drawn on a 96 x 68
// grid, shown at 64 to 96px wide (.icon). To make a new one, keep to the
// same parts: one main figure, one dotted "context" figure, one or two
// square nodes, the ground line.
import type { ReactNode } from "react";

// ---------- Method icons ----------
// One per step, drawn like small technical diagrams: 1px lines, dotted
// secondary lines, small square nodes.
const dim = { opacity: 0.5 };
const dots = { strokeDasharray: "1 3", strokeLinecap: "round" as const };
const sq = (x: number, y: number, s = 5, filled = true) => (
  <rect x={x - s / 2} y={y - s / 2} width={s} height={s} fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"} />
);

// Simplified (design review): one main figure and one square node each, no
// dotted context lines, so they hold up at a glance.
const methodIcons: Record<string, ReactNode> = {
  // Personas: one person.
  personas: (
    <>
      <circle cx="48" cy="20" r="9" />
      <path d="M28 56c0-12 9-20 20-20s20 8 20 20" />
      {sq(48, 56, 6)}
    </>
  ),
  // User journeys: one route from start to finish.
  journeys: (
    <>
      <path d="M12 52h12c12 0 12-34 24-34s12 34 24 34h12" />
      {sq(12, 52, 6)}
      {sq(84, 52, 6, false)}
    </>
  ),
  // Scoping: a frame round what goes in.
  scoping: (
    <>
      <rect x="18" y="10" width="60" height="44" />
      <rect x="30" y="22" width="14" height="14" fill="currentColor" stroke="none" />
      <path d="M52 29h14M30 44h36" />
    </>
  ),
  // A clear plan: three staggered stages.
  plan: (
    <>
      <path d="M12 16h32M32 34h32M52 52h32" />
      {sq(12, 16, 6)}
      {sq(32, 34, 6)}
      {sq(84, 52, 6, false)}
    </>
  ),
};

// ---------- Service icons ----------
const serviceIcons: Record<string, ReactNode> = {
  // Discovery: a lens.
  discovery: (
    <>
      <circle cx="42" cy="28" r="18" />
      <path d="M55 41 72 58" />
      {sq(42, 28, 6)}
    </>
  ),
  // Planning: a board with one part placed.
  planning: (
    <>
      <rect x="14" y="8" width="68" height="50" />
      <path d="M14 22h68" />
      <rect x="24" y="32" width="16" height="16" fill="currentColor" stroke="none" />
      <path d="M50 36h22M50 44h14" />
    </>
  ),
  // Implementation: code brackets round the part being built.
  implementation: (
    <>
      <path d="M32 14 12 34l20 20M64 14l20 20-20 20" />
      {sq(48, 34, 8)}
    </>
  ),
  // Maintenance: a loop that keeps running.
  maintenance: (
    <>
      <path d="M70 34a22 22 0 1 1-6.5-15.6" />
      <path d="M64.5 7.5v11h-11" />
      {sq(48, 34, 8)}
    </>
  ),
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg className={`micon ${className ?? ""}`} viewBox="0 0 96 68" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      {serviceIcons[name]}
    </svg>
  );
}

export function MethodIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg className={`micon ${className ?? ""}`} viewBox="0 0 96 68" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      {methodIcons[name]}
    </svg>
  );
}


// ---------- Industry icons ----------
// Same parts as the method icons: one main figure, one dotted context
// figure, square nodes, the ground line.
const industryIcons: Record<string, ReactNode> = {
  // Fintech: a card, and the line of approvals it passes through.
  fintech: (
    <>
      <rect x="14" y="12" width="48" height="32" />
      <path d="M14 22h48" style={dim} />
      <rect x="20" y="30" width="10" height="7" fill="currentColor" stroke="none" />
      <path d="M62 28h10l6-10 6 20 4-10" style={dim} {...dots} />
      {sq(88, 28, 6, false)}
      <path d="M4 62h88" style={dim} />
      {sq(38, 62)}
    </>
  ),
  // Healthtech: a cross held inside a steady pulse.
  healthtech: (
    <>
      <path d="M42 14h12v12h12v12H54v12H42V38H30V26h12z" />
      <path d="M6 32h14l4-8 6 16" style={dim} {...dots} />
      <path d="M66 32h8l4-8 6 16 4-8" style={dim} {...dots} />
      {sq(48, 32, 5)}
      <path d="M4 62h88" style={dim} />
    </>
  ),
  // Retail and commerce: a bag, with the shelf of what is around it.
  retail: (
    <>
      <path d="M32 24h32l4 32H28z" />
      <path d="M40 24v-4a8 8 0 0 1 16 0v4" />
      <g style={dim} {...dots}>
        <rect x="6" y="34" width="14" height="22" />
        <rect x="76" y="28" width="14" height="28" />
      </g>
      {sq(48, 38, 6)}
      <path d="M4 62h88" style={dim} />
    </>
  ),
  // SaaS: a window of the product, with the modules plugged into it.
  saas: (
    <>
      <rect x="16" y="8" width="56" height="40" />
      <path d="M16 18h56" style={dim} />
      <rect x="22" y="24" width="18" height="18" fill="currentColor" stroke="none" />
      <path d="M46 26h20M46 33h14M46 40h18" style={dim} {...dots} />
      <path d="M72 28h12v20H72" style={dim} {...dots} />
      {sq(84, 28, 5, false)}
      <path d="M4 62h88" style={dim} />
    </>
  ),
  // Logistics: a route between two depots, with the parcel on its way.
  logistics: (
    <>
      <rect x="6" y="40" width="16" height="16" />
      <rect x="74" y="30" width="16" height="26" />
      <path d="M22 48c16 0 18-24 34-24h18" style={dim} {...dots} />
      <rect x="42" y="26" width="10" height="10" fill="currentColor" stroke="none" />
      {sq(14, 48, 5, false)}
      <path d="M4 62h88" style={dim} />
    </>
  ),
  // Public sector: columns under a roof, open to everyone in front of it.
  public: (
    <>
      <path d="M18 22 48 8l30 14z" />
      <path d="M26 26v26M40 26v26M56 26v26M70 26v26" />
      <path d="M14 56h68" />
      <g style={dim} {...dots}>
        <circle cx="8" cy="44" r="3" />
        <circle cx="88" cy="44" r="3" />
      </g>
      {sq(48, 17, 4)}
      <path d="M4 62h88" style={dim} />
    </>
  ),
};

export function IndustryIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg className={`micon ${className ?? ""}`} viewBox="0 0 96 68" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      {industryIcons[name]}
    </svg>
  );
}

export const serviceIconNames = Object.keys(serviceIcons);
export const methodIconNames = Object.keys(methodIcons);
