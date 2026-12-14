"use client";
// How we work, as the line from kuix-wf2: four steps along one wave that runs
// edge to edge. Nothing is held while you scroll. When the section comes on
// screen the faint line fades in, the green ink runs along it from left to
// right (about two seconds) and each step fades in as the ink reaches it.
// Phones and reduced motion get the settled line and the steps as a list.
import { useEffect, useRef } from "react";
import { MethodIcon } from "../brand/icons";
import { clamp, reducedMotion, T, useSeen } from "../motion/reveal";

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
const RUN = 2.2; // seconds for the ink to cross

export function MethodWave({ index, label, title, text, steps }: { index?: string; label: string; title: string; text?: string; steps: Step[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const faint = useRef<SVGPathElement>(null);
  const anchors = useRef<(HTMLDivElement | null)[]>([]);
  const seen = useSeen(stage);

  useEffect(() => {
    let raf = 0;
    let t0 = 0;
    let last = "";
    const frame = (now: number) => {
      const st = stage.current;
      const path = line.current;
      if (!st || !path || !svg.current) return;
      if (!t0) t0 = now;
      const w = st.clientWidth;
      const h = st.clientHeight;
      const still = reducedMotion() || w < 800;
      const time = still ? 99 : seen ? (now - t0) / 1000 : 0;
      const draw = seen ? smooth(0, 0.9, time) : 0;
      const load = smooth(0.3, 0.3 + RUN, time) * 1.14;
      const key = `${w}|${h}|${draw.toFixed(4)}|${load.toFixed(4)}`;
      if (key !== last) {
        last = key;
        svg.current.setAttribute("viewBox", `0 0 ${w} ${h}`);
        const base = h * 0.5;
        const amp = h * 0.22;
        const ax = ANCHORS.map((a) => a.x * w);
        const ay = ANCHORS.map((a) => base + a.y * amp);
        const y = (x: number) => {
          if (x <= ax[0]) return ay[0];
          if (x >= ax[3]) return ay[3];
          let k = 0;
          while (x > ax[k + 1]) k++;
          const u = (x - ax[k]) / (ax[k + 1] - ax[k]);
          return ay[k] + ((ay[k + 1] - ay[k]) * (1 - Math.cos(Math.PI * u))) / 2;
        };
        let d = "";
        let len = 0;
        let inked = 0;
        let px = 0;
        let py = 0;
        for (let i = 0; i <= SAMPLES; i++) {
          const x = -4 + ((w + 8) * i) / SAMPLES;
          const yy = y(x);
          d += `${i ? "L" : "M"}${x.toFixed(1)} ${yy.toFixed(1)}`;
          if (i) len += Math.hypot(x - px, yy - py);
          if (x <= load * w) inked = len;
          px = x;
          py = yy;
        }
        path.setAttribute("d", d);
        path.style.strokeDashoffset = String(1 - inked / Math.max(1, len));
        if (faint.current) {
          faint.current.setAttribute("d", d);
          faint.current.style.opacity = String(draw);
        }
        anchors.current.forEach((a, k) => {
          if (!a) return;
          a.style.transform = `translate(${ax[k].toFixed(1)}px, ${ay[k].toFixed(1)}px)`;
          a.toggleAttribute("data-up", ANCHORS[k].y < 0);
          a.toggleAttribute("data-on", load >= ANCHORS[k].x + 0.01);
        });
      }
      // Keep going only while the ink is still running.
      if (seen && time < RUN + 0.6) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    });
    if (stage.current) ro.observe(stage.current);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [seen]);

  return (
    <section className="wave" id="method" data-bg="white">
      <div className="wrap">
        <div className="split-head">
          <div className="split-head-title">
            <T text={label} className="eyebrow" />
            <T as="h2" text={title} className="display display-s" delay={0.05} />
          </div>
          {text && <T as="p" text={text} className="body" delay={0.15} />}
        </div>
      </div>
      <div ref={stage} className="wave-stage" data-index={index}>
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
              <h3 className="title">
                <span className="meta">{String(k + 1).padStart(2, "0")}</span>
                {s.title}
              </h3>
              <p className="body-s">{s.body}</p>
            </div>
          </div>
        ))}
      </div>
      <ol className="wave-list wrap">
        {steps.map((s, k) => (
          <li key={s.key}>
            <span className="meta">{String(k + 1).padStart(2, "0")}</span>
            <span className="title">{s.title}</span>
            <span className="body-s">{s.body}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
