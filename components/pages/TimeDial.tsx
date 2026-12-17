"use client";
// How we got here: a picture per milestone crossfading behind a big year,
// and a curved dial at the foot with a fixed marker in the middle. The dial
// turns slowly by itself to Today, rests, and starts over; drag it (or use
// the arrow keys) to take over. It never goes past Today. Reduced motion:
// no auto turn, instant changes.
import { useEffect, useRef, useState } from "react";
import type { Tint } from "@/content/pages";

type M = { year: string; phase: string; line: string; tint: Tint };
const R = 700, A = (22 * Math.PI) / 180, AMAX = (50 * Math.PI) / 180;

export function TimeDial({ items }: { items: M[] }) {
  const N = items.length, MAX = N - 1;
  const [p, setP] = useState(0);
  const st = useRef({ p: 0, v: 0, idle: 0, end: 0, drag: false, snap: null as number | null, rm: false, on: false });
  const root = useRef<HTMLDivElement>(null);
  const dial = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = st.current;
    s.rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => (s.on = e.isIntersecting));
    if (root.current) io.observe(root.current);
    let last = performance.now(), raf = 0;
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!s.drag) {
        if (Math.abs(s.v) > 0.02) { s.p += s.v * dt; s.v *= Math.pow(0.03, dt); s.idle = 0; }
        else if (s.snap !== null) {
          const d = s.snap - s.p;
          if (Math.abs(d) < 0.002 || s.rm) { s.p = s.snap; s.snap = null; } else s.p += d * Math.min(1, dt * 6);
          s.idle = 0;
        } else {
          s.v = 0;
          if (s.on) s.idle += dt;
          if (!s.rm && s.idle > 2.5) {
            if (s.p < MAX) s.p = Math.min(MAX, s.p + dt * 0.3);
            else if ((s.end += dt) > 2.5) { s.end = 0; s.snap = 0; }
          }
        }
      }
      s.p = Math.max(0, Math.min(MAX, s.p));
      setP(s.p);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [MAX]);

  const down = (e: React.PointerEvent) => {
    const s = st.current;
    const x0 = e.clientX, p0 = s.p, w = dial.current?.getBoundingClientRect().width ?? 1440;
    const S = R * A * Math.min(1, w / 1440);
    let lx = x0, lt = performance.now();
    s.drag = true; s.v = 0; s.snap = null; s.end = 0;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const mv = (ev: PointerEvent) => {
      const now = performance.now();
      s.p = Math.max(0, Math.min(MAX, p0 - (ev.clientX - x0) / S));
      s.v = -((ev.clientX - lx) / S) / Math.max(0.001, (now - lt) / 1000);
      lx = ev.clientX; lt = now;
    };
    const up = () => {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", up);
      s.drag = false; s.idle = 0;
      const v = Math.max(-3, Math.min(3, s.v));
      s.snap = Math.max(0, Math.min(MAX, Math.round(s.p + v * 0.35)));
      s.v = 0;
    };
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
  };
  const key = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const s = st.current;
    s.idle = 0;
    s.snap = Math.max(0, Math.min(MAX, Math.round(s.p) + (e.key === "ArrowRight" ? 1 : -1)));
  };

  const a = Math.min(MAX, Math.round(p));
  const frac = Math.abs(p - Math.round(p));
  const cx = 50; // percent
  const ticks = [];
  for (let j = 0; j <= MAX * 4; j++) {
    const th = (j / 4 - p) * A;
    if (Math.abs(th) > AMAX) continue;
    const major = j % 4 === 0, fade = Math.max(0, 1 - Math.pow(Math.abs(th) / AMAX, 3));
    const sn = Math.sin(th), cs = Math.cos(th), deg = (th * 180) / Math.PI;
    ticks.push(
      <span key={`t${j}`} className={`dial-tick${major ? " major" : ""}`} style={{ left: `calc(${cx}% + ${(R * sn).toFixed(1)}px)`, top: `${(12 + R - R * cs).toFixed(1)}px`, opacity: fade * (major ? 1 : 0.5), transform: `translate(-50%,-50%) rotate(${deg.toFixed(2)}deg)` }} />,
    );
    if (major) {
      const rr = R - 44;
      ticks.push(
        <span key={`l${j}`} className="dial-label meta" style={{ left: `calc(${cx}% + ${(rr * sn).toFixed(1)}px)`, top: `${(12 + R - rr * cs).toFixed(1)}px`, opacity: fade, transform: `translate(-50%,-50%) rotate(${deg.toFixed(2)}deg)` }}>
          {items[j / 4].year}
        </span>,
      );
    }
  }
  const m = items[a];
  return (
    <div ref={root} className="dial-stage">
      {items.map((it, k) => (
        <div key={it.year} className="dial-pic" style={{ background: `var(--${it.tint}-300)`, opacity: Math.max(0, 1 - Math.abs(p - k)) }} aria-hidden />
      ))}
      <div className="dial-shade" aria-hidden />
      <div className="dial-copy" style={{ opacity: Math.max(0, 1 - frac * 2.4) }} aria-live="polite">
        <span className="meta dial-phase"><i style={{ background: `var(--${m.tint}-300)` }} />{m.phase}</span>
        <span className="dial-year">{m.year}</span>
        <p className="dial-line">{m.line}</p>
      </div>
      <div ref={dial} className="dial" role="slider" tabIndex={0} aria-label="Timeline" aria-valuemin={0} aria-valuemax={MAX} aria-valuenow={a} aria-valuetext={`${m.year}: ${m.phase}`} onPointerDown={down} onKeyDown={key}>
        {ticks}
        <span className="dial-marker" aria-hidden />
      </div>
    </div>
  );
}
