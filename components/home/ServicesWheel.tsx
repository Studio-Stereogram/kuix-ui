"use client";
// Services, as the wheel from kuix-wf2. One screen, no scroll hold: the
// heading on the left, and on the right a large wheel, of which only the
// right-hand arc shows. Each stage hangs off the wheel by a small node. You
// turn the wheel by dragging it (up or sideways, with a flick that settles on
// the nearest stage), with a sideways swipe on a trackpad, with the arrow keys
// or by clicking a stage. The one at the rightmost point is in full ink; the
// ones before and after it sit further round and further back, and fade. The
// wheel fades in with the scroll as the section arrives, and out as it leaves.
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

    // ---- Drag, flick, trackpad swipe, arrow keys, click ----
    let pos = 0;
    let dragging = false;
    let moved = 0;
    let lastP = 0;
    let lastT = 0;
    let vel = 0;
    let coasting = false;
    const perPx = () => 1 / Math.max(1, R * step * 1.5);
    const bound = (x: number) => clamp(x, -0.35, n - 1 + 0.35);
    const rest = (x: number) => clamp(Math.round(x), 0, n - 1);
    // Up and left both turn the wheel forward, so a drag in either works.
    const along = (e: PointerEvent) => -(e.clientY + e.clientX);
    const down = (e: PointerEvent) => {
      if (e.button !== 0 || narrow.matches) return;
      dragging = true;
      coasting = false;
      moved = 0;
      vel = 0;
      lastP = along(e);
      lastT = performance.now();
      st.dataset.dragging = "";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const p = along(e);
      const dp = p - lastP;
      const now = performance.now();
      const dt = Math.max(1, now - lastT) / 1000;
      lastP = p;
      lastT = now;
      moved += Math.abs(dp);
      if (moved > 6 && !st.hasPointerCapture(e.pointerId)) st.setPointerCapture(e.pointerId);
      const d = dp * perPx();
      pos = bound(pos + d);
      vel = vel * 0.6 + (d / dt) * 0.4;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      delete st.dataset.dragging;
      coasting = true;
    };
    const click = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const li = (e.target as HTMLElement).closest(".wheel-card");
      const i = li ? cards.current.indexOf(li as HTMLLIElement) : -1;
      if (i >= 0) {
        pos = i;
        coasting = false;
      }
    };
    let wheelT = 0;
    const wheel = (e: WheelEvent) => {
      if (narrow.matches || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      pos = bound(pos + e.deltaX * perPx());
      coasting = false;
      window.clearTimeout(wheelT);
      wheelT = window.setTimeout(() => {
        vel = 0;
        coasting = true;
      }, 140);
    };
    const key = (e: KeyboardEvent) => {
      const fwd = e.key === "ArrowDown" || e.key === "ArrowRight";
      const back = e.key === "ArrowUp" || e.key === "ArrowLeft";
      if (!fwd && !back) return;
      e.preventDefault();
      pos = rest(Math.round(pos) + (fwd ? 1 : -1));
      coasting = false;
    };
    st.addEventListener("pointerdown", down);
    st.addEventListener("pointermove", move);
    st.addEventListener("pointerup", up);
    st.addEventListener("pointercancel", up);
    st.addEventListener("lostpointercapture", up);
    st.addEventListener("click", click, true);
    st.addEventListener("wheel", wheel, { passive: false });
    st.addEventListener("keydown", key);

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (coasting) {
        pos = bound(pos + vel * dt);
        vel *= Math.exp(-dt * 5);
        if (Math.abs(vel) < 0.6) {
          const snap = rest(pos + vel * 0.15);
          pos += (snap - pos) * (1 - Math.exp(-dt * 9));
          if (Math.abs(snap - pos) < 0.001) {
            pos = snap;
            coasting = false;
          }
        }
      }
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (sized && r.bottom > -vh * 0.3 && r.top < vh * 1.3) {
        if (reduced) {
          s = Math.round(pos);
        } else {
          s += (pos - s) * (1 - Math.exp(-dt * 9));
          // The wheel fades in with the scroll as the section arrives: the
          // mirror of how it fades out with the scroll as it leaves.
          ring = 1;
          show = smooth(vh * 0.5, vh * 0.95, vh - r.top);
        }
        draw();
        if (svg.current) svg.current.style.opacity = reduced ? "" : Math.min(smooth(vh * 0.5, vh * 0.95, vh - r.top), smooth(vh * 0.5, vh * 0.95, r.bottom)).toFixed(3);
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
      window.clearTimeout(wheelT);
      ro.disconnect();
      narrow.removeEventListener("change", measure);
      st.removeEventListener("pointerdown", down);
      st.removeEventListener("pointermove", move);
      st.removeEventListener("pointerup", up);
      st.removeEventListener("pointercancel", up);
      st.removeEventListener("lostpointercapture", up);
      st.removeEventListener("click", click, true);
      st.removeEventListener("wheel", wheel);
      st.removeEventListener("keydown", key);
    };
  }, [n]);

  return (
    <div ref={pin} className="wheel-pin" id="services" data-bg="paper" style={{ ["--pin" as string]: "100svh" }}>
      <div className="wheel-sticky">
        <div ref={stage} className="wheel-stage" tabIndex={0} role="region" aria-label={`${label}: drag the wheel or use the arrow keys`}>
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
              <Cta href="/services/" soft>
                {cta}
              </Cta>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
