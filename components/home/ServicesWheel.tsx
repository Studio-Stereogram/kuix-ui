"use client";
// Services, as the wheel from kuix-wf2. The screen holds while you scroll:
// the heading on the left, and on the right a large wheel, of which only the
// right-hand arc shows. Each stage hangs off the wheel by a small node;
// scrolling turns the wheel, so the stages come round one after another. The
// one at the rightmost point is in full ink; the ones before and after it sit
// further round and further back, and fade (no blur, no tilt). The wheel opens
// quickly on its own as soon as the section is in view, from a small dotted
// ring into the full line, which fades out towards the top and bottom.
// Phones get the same stages as a list under the heading.
import { useEffect, useRef } from "react";
import { ServiceIcon } from "../brand/icons";
import { reducedMotion, T } from "../motion/reveal";
import { Title } from "../motion/Title";
import { Cta } from "../ui/Cta";

type Item = { title: string; icon: string; body: string; deliverables: string[] };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 4);
// Holds each stage in focus for part of its scroll range.
const dwell = (x: number) => Math.floor(x) + smooth(0.18, 0.82, x - Math.floor(x));
const SVH_PER_CARD = 55; // scroll per stage, in screen heights (%)
const DEPTH = 0.55; // how much smaller a stage gets per step round the wheel

export function ServicesWheel({ label, title, text, cta, items }: { label: string; title: string; text: string; cta: string; items: Item[] }) {
  const pin = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);
  const arc = useRef<SVGPathElement>(null);
  const dots = useRef<SVGPathElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const grad = useRef<SVGLinearGradientElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const n = items.length;

  useEffect(() => {
    const el = pin.current;
    const st = stage.current;
    if (!el || !st) return;
    const reduced = reducedMotion();
    const narrow = window.matchMedia("(max-width: 900px)");
    let W = 0, H = 0, cx = 0, cy = 0, R = 1, step = 0.4, gap = 36;
    let ring = reduced ? 1 : 0;
    let drawn = -1;
    let hs: number[] = [];
    let s = 0;
    let show = reduced ? 1 : 0;
    let raf = 0;
    let last = performance.now();
    let sized = false;
    let opened = reduced;

    const measure = () => {
      if (narrow.matches) {
        sized = false;
        cards.current.forEach((c) => c && c.removeAttribute("style"));
        return;
      }
      W = st.clientWidth;
      H = st.clientHeight;
      if (!W || !H) return;
      const sr = side.current?.getBoundingClientRect();
      const s0 = st.getBoundingClientRect();
      const margin = sr ? sr.left - s0.left : 64;
      gap = clamp(W * 0.025, 28, 44);
      const xf = Math.max(W * 0.58, (sr ? sr.right - s0.left : 0) + W * 0.035);
      const cw = Math.min(W - xf - gap - margin, 520);
      st.style.setProperty("--cw", `${cw.toFixed(1)}px`);
      st.style.setProperty("--gap", `${gap.toFixed(1)}px`);
      hs = cards.current.map((c) => (c ? c.offsetHeight : 0));
      const tall = Math.max(1, ...hs);
      R = H * 0.62;
      cx = xf - R;
      cy = H * 0.5 + 14;
      step = Math.asin(clamp((tall * 0.9 + 60) / R, 0.2, 0.9));
      if (svg.current) {
        svg.current.setAttribute("viewBox", `0 0 ${W} ${H}`);
        grad.current?.setAttribute("y1", "0");
        grad.current?.setAttribute("y2", String(H));
        svg.current.style.setProperty("--cut-a", `${(cx - R * 0.45).toFixed(1)}px`);
        svg.current.style.setProperty("--cut-b", `${(cx - R * 0.1).toFixed(1)}px`);
      }
      drawn = -1;
      sized = true;
    };

    const drawRing = () => {
      if (ring === drawn || !arc.current || !dots.current) return;
      drawn = ring;
      const g = 1 - Math.pow(1 - ring, 3);
      const r = Math.max(1, R * (0.16 + 0.84 * g));
      const fx = cx + R;
      let d = "";
      for (let k = 0; k < 120; k++) {
        const a = (k / 120) * Math.PI * 2;
        d += `${k ? "L" : "M"}${(fx - r + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
      }
      d += "Z";
      const solid = smooth(0.5, 1, ring);
      arc.current.setAttribute("d", d);
      arc.current.style.opacity = solid.toFixed(3);
      dots.current.setAttribute("d", d);
      dots.current.style.opacity = (smooth(0, 0.1, ring) * (1 - solid)).toFixed(3);
      svg.current?.style.setProperty("--keep", (1 - smooth(0.55, 1, ring)).toFixed(3));
    };

    const draw = () => {
      drawRing();
      cards.current.forEach((c, i) => {
        if (!c) return;
        const u0 = i - s;
        const e = easeOut(show * 1.35 - Math.max(0, u0) * 0.22);
        const u = u0 + (1 - e) * 0.42;
        const au = Math.abs(u);
        if (au > 2.3) {
          c.style.opacity = "0";
          c.style.visibility = "hidden";
          return;
        }
        const a = u * step;
        const x = cx + R * Math.cos(a);
        const y = cy + R * Math.sin(a);
        const near = smooth(0, 1, au);
        const out = smooth(1.2, 2, au);
        const vis = (1 - near * 0.7) * (1 - out) * smooth(0, 0.5, e);
        const sc = 1 - Math.min(1, au) * (1 - DEPTH) * 0.5;
        c.style.visibility = "visible";
        c.style.transform = `translate3d(${(x + gap).toFixed(1)}px, ${(y - (hs[i] || 0) / 2).toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        c.style.opacity = vis.toFixed(3);
        c.style.zIndex = String(20 - Math.round(au * 4));
        c.toggleAttribute("data-front", au < 0.5);
      });
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (sized && r.bottom > -vh * 0.3 && r.top < vh * 1.3) {
        const p = clamp01(-r.top / Math.max(1, r.height - vh));
        const target = dwell(clamp01((p - 0.04) / 0.9) * (n - 1) * 0.9999);
        if (reduced) {
          s = Math.round(target);
        } else {
          s += (target - s) * (1 - Math.exp(-dt * 7));
          // The wheel opens on its own, quickly, as soon as the section is
          // well in view (not tied to the scroll), and then stays open.
          if (!opened && r.top < vh * 0.6) opened = true;
          if (opened) {
            ring = clamp01(ring + dt / 0.45);
            if (ring > 0.6) show = clamp01(show + dt / 0.5);
          }
        }
        draw();
        if (svg.current) svg.current.style.opacity = reduced ? "" : smooth(vh * 0.5, vh * 0.95, r.bottom).toFixed(3);
      }
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(st);
    if (side.current) ro.observe(side.current);
    narrow.addEventListener("change", measure);
    measure();
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      narrow.removeEventListener("change", measure);
    };
  }, [n]);

  return (
    <div ref={pin} className="wheel-pin" id="services" data-bg="paper" style={{ ["--pin" as string]: `${100 + (n - 1) * SVH_PER_CARD + 25}svh` }}>
      <div className="wheel-sticky">
        <div ref={stage} className="wheel-stage">
          <svg ref={svg} className="wheel-arc" aria-hidden>
            <defs>
              {/* The line is strongest at the focus point and fades out towards the top and bottom of the screen */}
              <linearGradient ref={grad} id="wheel-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="var(--grey-500)" stopOpacity="0" />
                <stop offset="0.3" stopColor="var(--grey-500)" stopOpacity="0.5" />
                <stop offset="0.7" stopColor="var(--grey-500)" stopOpacity="0.5" />
                <stop offset="1" stopColor="var(--grey-500)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path ref={dots} className="wheel-arc-dots" />
            <path ref={arc} />
          </svg>
          <ol className="wheel-cards">
            {items.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className="wheel-card"
              >
                <span className="wheel-icon">
                  <ServiceIcon name={s.icon} />
                </span>
                <h3 className="wheel-title">{s.title}</h3>
                <p className="body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="wrap wheel-front">
          <div ref={side} className="wheel-side">
            <T text={label} className="eyebrow" />
            <Title text={title} />
            <T as="p" text={text} className="body" delay={0.15} />
            <div className="wheel-cta">
              <Cta href="#contact" soft>
                {cta}
              </Cta>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
