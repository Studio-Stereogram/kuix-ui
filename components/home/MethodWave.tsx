"use client";
// How we work, as the line from kuix-wf2 that finds its shape: one screen
// held while you scroll, with the line running edge to edge. It draws itself,
// faint and shaky, as the section arrives; scrolling on inks it from left to
// right, the inked part settling into a clean curve through four points, one
// per step, and each step rises in as the ink reaches it. By the end of the
// hold the line has straightened out completely.
//
// The hold is short (the pin is 150% of the screen, so about half a screen of
// scrolling is spent on the line, against 80% on kuix-wf2) and the ink is
// complete after the first half of it. Phones and reduced motion get the
// settled line and the steps as a plain list, with no hold.
import { useEffect, useRef } from "react";
import { MethodIcon } from "../brand/icons";
import { clamp, reducedMotion, T } from "../motion/reveal";

type Step = { key: string; title: string; body: string };

const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

// Anchors: x as a share of the width, y as a share of the amplitude (negative
// is up). Start low, peak, trough, settle near the middle.
const ANCHORS = [
  { x: 0.12, y: 0.7 },
  { x: 0.37, y: -1 },
  { x: 0.63, y: 0.85 },
  { x: 0.87, y: -0.35 },
];
const SAMPLES = 200;

export function MethodWave({ label, title, steps }: { label: string; title: string; text?: string; steps: Step[] }) {
  const pin = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const faint = useRef<SVGPathElement>(null);
  const anchors = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = reducedMotion();
    let raf = 0;
    let last = "";
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const el = pin.current;
      const st = stage.current;
      const path = line.current;
      if (!el || !st || !path || !svg.current) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const w = st.clientWidth;
      const h = st.clientHeight;
      const still = reduced || w < 800;
      // enter: 0 when the section's top shows at the foot of the screen, 1
      // when it pins. p: progress through the hold.
      const enter = still ? 1 : clamp((vh - r.top) / vh);
      const p = still ? 0.55 : clamp(-r.top / Math.max(1, r.height - vh));
      const key = `${w}|${h}|${enter.toFixed(4)}|${p.toFixed(4)}`;
      if (key === last) return;
      last = key;

      svg.current.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const base = h * 0.52;
      const amp = h * 0.2;
      const draw = smooth(0.25, 0.9, enter);
      // The ink starts as the screen pins and reaches the far edge halfway
      // through the hold; the line relaxes over the last stretch.
      const load = clamp(p / 0.5) * 1.14;
      const flat = smooth(0.62, 0.96, p);

      const ax = ANCHORS.map((a) => a.x * w);
      const ay = ANCHORS.map((a) => base + a.y * amp * (1 - flat));
      const clean = (x: number) => {
        if (x <= ax[0]) return ay[0];
        if (x >= ax[3]) return ay[3];
        let k = 0;
        while (x > ax[k + 1]) k++;
        const t = (x - ax[k]) / (ax[k + 1] - ax[k]);
        return ay[k] + ((ay[k + 1] - ay[k]) * (1 - Math.cos(Math.PI * t))) / 2;
      };
      const shake = (x: number) => {
        const u = x / w;
        return (
          (Math.sin(u * 23 + 1.3) * 0.22 + Math.sin(u * 51 + 0.4) * 0.09 + Math.sin(u * 97 + 2.1) * 0.04 + Math.sin(u * 7 + 0.2) * 0.35) *
          amp *
          (1 - smooth(load + 0.1, load - 0.04, u)) *
          (1 - flat)
        );
      };
      let d = "";
      let len = 0;
      let inked = 0;
      let px = 0;
      let py = 0;
      for (let i = 0; i <= SAMPLES; i++) {
        const x = -4 + ((w + 8) * i) / SAMPLES;
        const y = clean(x) + shake(x);
        d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
        if (i) len += Math.hypot(x - px, y - py);
        if (x <= load * w) inked = len;
        px = x;
        py = y;
      }
      path.setAttribute("d", d);
      path.style.strokeDashoffset = String(1 - Math.min(draw, inked / Math.max(1, len)));
      if (faint.current) {
        faint.current.setAttribute("d", d);
        faint.current.style.strokeDashoffset = String(1 - draw);
      }
      anchors.current.forEach((a, k) => {
        if (!a) return;
        a.style.transform = `translate(${ax[k].toFixed(1)}px, ${ay[k].toFixed(1)}px)`;
        a.toggleAttribute("data-up", ANCHORS[k].y < 0);
        a.toggleAttribute("data-on", load >= ANCHORS[k].x + 0.01);
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={pin} className="wave-pin" id="method" data-bg="white">
      <section className="wave">
        <div className="wrap">
          <div className="section-head wave-head">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <T text={label} className="eyebrow" />
              <T as="h2" text={title} className="display" delay={0.05} />
            </div>
          </div>
        </div>
        <div ref={stage} className="wave-stage">
          <svg ref={svg} className="wave-line" aria-hidden>
            <path ref={faint} pathLength={1} className="wave-path wave-faint" />
            <defs>
              {/* The ink: the primary gradient of the design system, Green 300 to 500 */}
              <linearGradient id="wave-ink" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--green-300)" />
                <stop offset="1" stopColor="var(--green-500)" />
              </linearGradient>
            </defs>
            <path ref={line} pathLength={1} className="wave-path" stroke="url(#wave-ink)" />
          </svg>
          {steps.map((s, k) => (
            <div
              key={s.key}
              ref={(el) => {
                anchors.current[k] = el;
              }}
              className="wave-step"
            >
              <span className="wave-dot" aria-hidden />
              <div className="wave-text">
                <MethodIcon name={s.key} />
                <h3 className="title">{s.title}</h3>
                <p className="body-s">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
        <ol className="wave-list wrap">
          {steps.map((s, k) => (
            <li key={s.key}>
              <span className="title">{s.title}</span>
              <span className="body-s">{s.body}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
