"use client";
// Industries, as the card row from kuix-wf2: the cards hang on a wide,
// shallow arc, lowest in the middle of the screen and rising towards both
// edges. Drag (mouse, pen, finger), swipe sideways on a trackpad or use the
// arrow keys to carry them along it; a flick keeps them going for a moment
// before they settle with one card in the middle. As the section comes up the
// screen the row swings in from the right. The page itself is never held.
// Cards away from the middle follow the slope of the arc, drop back a little
// and fade into the page colour (no blur, no tilt).
import { useEffect, useRef } from "react";
import { IndustryIcon } from "../brand/icons";
import { reducedMotion, T, vars } from "../motion/reveal";
import { Title } from "../motion/Title";

type Item = { name: string; icon: string; count: number; body: string };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const RAD = Math.PI / 180;
const REF_W = 1140;
const SLOPE = 1.35;
const START_WIDE = 0.42;
const START_PHONE = 0.14;
const palettes = ["green", "blue", "orange", "ruby"];

export function IndustryArc({ label, title, text, items }: { label: string; title: string; text: string; items: Item[] }) {
  const pin = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const thread = useRef<SVGPathElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const n = items.length;

  useEffect(() => {
    const el = pin.current;
    const v = view.current;
    if (!el || !v) return;
    const reduced = reducedMotion();
    let W = 0, H = 0, R = 1, cy = 0, step = 0.5, iw = 0, cardH = 0;
    let START = window.innerWidth < 768 ? START_PHONE : START_WIDE;
    let s = START;
    let pos = START;
    let gapPx = 48;
    let unit = 1;
    let raf = 0;
    let last = performance.now();
    let sized = false;

    const measure = () => {
      const was = START;
      START = window.innerWidth < 768 ? START_PHONE : START_WIDE;
      if (pos === was) pos = START;
      const first = els.current[0];
      W = v.clientWidth;
      H = v.clientHeight;
      if (!W || !H || !first) return;
      iw = first.offsetWidth;
      const ih = first.offsetHeight;
      cardH = (first.firstElementChild as HTMLElement | null)?.offsetHeight ?? ih * 0.7;
      const gap = clamp(W * 0.03, 16, 48);
      gapPx = gap;
      R = clamp(W * 1.8, iw * 2.5, 3600);
      step = Math.min(0.6, (iw + gap) / R);
      const free = Math.max(0, H - ih);
      const top = Math.max(0, free - clamp(H * 0.05, 16, 44));
      cy = top + cardH / 2 - R;
      if (svg.current && thread.current) {
        svg.current.setAttribute("viewBox", `0 0 ${W} ${H}`);
        let d = "";
        for (let k = 0; k <= 80; k++) {
          const a = (-60 + (120 * k) / 80) * RAD;
          d += `${k ? "L" : "M"}${(W / 2 + R * Math.sin(a)).toFixed(1)} ${(cy + R * Math.cos(a)).toFixed(1)}`;
        }
        thread.current.setAttribute("d", d);
      }
      const rw = Math.min(W, REF_W);
      const riw = clamp(rw * 0.27, 250, 420);
      const rR = clamp(rw * 1.8, riw * 2.5, 3600);
      const rstep = Math.min(0.6, (riw + clamp(rw * 0.03, 16, 48)) / rR);
      unit = (rR * Math.sin(rstep)) / (rw / 2);
      sized = true;
    };

    const draw = () => {
      const start = clamp01((1 - s) / (1 - START));
      els.current.forEach((it, i) => {
        if (!it) return;
        const u = i - s;
        if (Math.abs(u) > 3.4) {
          it.style.visibility = "hidden";
          return;
        }
        const a = u * step;
        const deg = a / RAD;
        const x = W / 2 + R * Math.sin(a);
        const y = cy + R * Math.cos(a);
        const ac = Math.abs(x - W / 2) / (W / 2) / unit;
        if (ac > 2.4) {
          it.style.visibility = "hidden";
          return;
        }
        const off = START * start;
        const fade = 1 - smooth(0.35 + off, 1.8 + off, ac);
        const sc = 1 - Math.min(1.6, ac) * 0.07;
        it.style.visibility = "visible";
        it.style.transform = `translate3d(${(x - iw / 2).toFixed(1)}px, ${(y - cardH / 2).toFixed(1)}px, 0) rotateZ(${(-deg * SLOPE).toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        it.style.setProperty("--fade", fade.toFixed(3));
        it.style.setProperty("--near", (1 - smooth(0.15, 0.8, ac)).toFixed(3));
        it.style.zIndex = String(20 - Math.round(ac * 4));
      });
    };

    // ---- Drag, flick, sideways swipe, arrow keys ----
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let lastT = 0;
    let vel = 0;
    let coasting = false;
    const perPx = () => 1 / Math.max(1, iw + gapPx);
    const bound = (x: number) => clamp(x, START - 0.35, n - 1 + 0.35);
    const rest = (x: number) => {
      const k = clamp(Math.round(x), 0, n - 1);
      return k === 0 ? START : k;
    };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      coasting = false;
      moved = 0;
      vel = 0;
      lastX = e.clientX;
      lastT = performance.now();
      v.dataset.dragging = "";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const now = performance.now();
      const dt = Math.max(1, now - lastT) / 1000;
      lastX = e.clientX;
      lastT = now;
      moved += Math.abs(dx);
      if (moved > 6 && !v.hasPointerCapture(e.pointerId)) v.setPointerCapture(e.pointerId);
      const d = -dx * perPx();
      pos = bound(pos + d);
      vel = vel * 0.6 + (d / dt) * 0.4;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      delete v.dataset.dragging;
      coasting = true;
    };
    const click = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    let wheelT = 0;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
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
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      pos = rest(Math.round(pos) + (e.key === "ArrowRight" ? 1 : -1));
      coasting = false;
    };
    v.addEventListener("pointerdown", down);
    v.addEventListener("pointermove", move);
    v.addEventListener("pointerup", up);
    v.addEventListener("pointercancel", up);
    v.addEventListener("lostpointercapture", up);
    v.addEventListener("click", click, true);
    v.addEventListener("wheel", wheel, { passive: false });
    v.addEventListener("keydown", key);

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
        // As the section comes up the screen, the row swings in from the right.
        const lead = reduced ? 0 : clamp01(r.top / vh) * 1.2;
        const target = pos - lead;
        s = reduced ? target : s + (target - s) * (1 - Math.exp(-dt * 9));
        if (Math.abs(target - s) < 0.002) s = target;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(v);
    if (els.current[0]) ro.observe(els.current[0]);
    measure();
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(wheelT);
      ro.disconnect();
      v.removeEventListener("pointerdown", down);
      v.removeEventListener("pointermove", move);
      v.removeEventListener("pointerup", up);
      v.removeEventListener("pointercancel", up);
      v.removeEventListener("lostpointercapture", up);
      v.removeEventListener("click", click, true);
      v.removeEventListener("wheel", wheel);
      v.removeEventListener("keydown", key);
    };
  }, [n]);

  return (
    <section ref={pin} className="arc" id="industries" data-bg="paper">
      <div className="wrap">
        <div className="split-head">
          <div className="split-head-title">
            <T text={label} className="eyebrow" />
            <Title text={title} />
          </div>
          <T as="p" text={text} className="body" delay={0.15} />
        </div>
      </div>
      <div ref={view} className="arc-view" tabIndex={0} role="region" aria-label={`${label}: drag or use the arrow keys`}>
        <svg ref={svg} className="arc-thread" aria-hidden>
          <path ref={thread} />
        </svg>
        {items.map((d, i) => {
          const p = palettes[i % palettes.length];
          return (
            <div
              key={d.name}
              className="arc-item"
              ref={(el) => {
                els.current[i] = el;
              }}
              style={vars({ "--bg": `var(--${p}-300)`, "--mk": `var(--${p}-800)` })}
            >
              <div className="arc-card">
                <span className="arc-top meta">
                  <span>({String(i + 1).padStart(2, "0")})</span>
                  <span>{d.count} projects</span>
                </span>
                <span className="arc-icon">
                  <IndustryIcon name={d.icon} />
                </span>
                <h3 className="arc-name">{d.name}</h3>
              </div>
              <p className="arc-cap body-s">{d.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
