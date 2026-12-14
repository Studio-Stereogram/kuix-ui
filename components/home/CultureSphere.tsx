"use client";
// Culture, as the sphere gallery from kuix-wf2: eight pictures floating on a
// slowly turning sphere. Nothing shows until the section is well into view;
// then the pictures set off one after another from the middle, far back, and
// fade out to their places as the sphere starts to turn. Drag to spin it.
// Near pictures are larger and on top, far ones smaller and fainter. The
// studio leads are photos; the rest are tinted tiles with the mark until the
// office photos arrive.
import { useEffect, useRef } from "react";
import { Mark } from "../brand/Mark";
import { reducedMotion, Rv, T, vars } from "../motion/reveal";
import { Title } from "../motion/Title";
import { Cta } from "../ui/Cta";

type Person = { name: string; role: string; img: string; bg: string };
type V = [number, number, number];

const COUNT = 8;
const RATIOS = ["3 / 4", "1 / 1", "4 / 5", "4 / 3", "3 / 4", "1 / 1", "4 / 3", "4 / 5"];
const CAMERA = 3.2;
const FLY_T = 1.7;
const EACH_T = 0.1;
const SPIN_T = 2.6;
const tints = ["var(--green-300)", "var(--blue-300)", "var(--orange-300)", "var(--ruby-300)", "var(--green-100)"];
const tintHex = ["#b9e690", "#93e3d8", "#fec561", "#ffa988", "#e2fada"];

const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
const mix = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function layouts(n: number) {
  const sphere: V[] = [];
  const origin: V[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = (1 - ((i + 0.5) / n) * 2) * 0.82;
    const r = Math.sqrt(1 - y * y);
    const a = golden * i;
    sphere.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    const k = Math.sin(i * 12.9898) * 43758.5453;
    const j = k - Math.floor(k);
    origin.push([(j - 0.5) * 0.3, (((k * 7) % 1) - 0.5) * 0.3, -2.4]);
  }
  return { sphere, origin };
}

export function CultureSphere({ label, title, text, cta, people, moments }: { label: string; title: string; text: string; cta: string; people: Person[]; moments: string[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const reduced = reducedMotion();
    const { sphere, origin } = layouts(COUNT);
    let rotY = 0.4;
    let rotX = -0.18;
    let vy = reduced ? 0 : 0.12;
    let vx = 0;
    let start = reduced ? 0 : -1;
    let raf = 0;
    let last = performance.now();
    let visible = false;
    let drag: { x: number; y: number; t: number } | null = null;

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = reduced ? 99 : start < 0 ? -1 : (now - start) / 1000;
      const spin = ease(t / SPIN_T);
      if (!drag) {
        vy += (0.12 - vy) * (1 - Math.exp(-dt * 0.8));
        vx += (0 - vx) * (1 - Math.exp(-dt * 2));
        rotY += vy * dt * (reduced ? 0 : 1);
        rotX = Math.max(-0.9, Math.min(0.9, rotX + vx * dt));
      }
      const ry = rotY * spin;
      const rx = rotX * spin;
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const w = el.clientWidth;
      const h = el.clientHeight;
      const tall = Math.max(0, ...cards.current.map((c) => (c ? c.offsetHeight : 0)));
      const phone = w < 768;
      const wide = cards.current[0]?.offsetWidth ?? 0;
      const ex = phone ? Math.max(60, w / 2 - wide * 0.46) : Math.min(w * 0.38, 620);
      const ey = phone ? Math.max(40, (h / 2 - tall * 0.5) / 0.8) : Math.max(40, Math.min(h * 0.36, h / 2 - tall * 0.64));
      cards.current.forEach((c, i) => {
        if (!c) return;
        const q = ease((t - i * EACH_T) / FLY_T);
        const p = mix(origin[i], sphere[i], q);
        const x1 = p[0] * cy + p[2] * sy;
        const z1 = -p[0] * sy + p[2] * cy;
        const y2 = p[1] * cx - z1 * sx;
        const z2 = p[1] * sx + z1 * cx;
        const s = CAMERA / (CAMERA - z2);
        const depth = Math.min(1, Math.max(0, (z2 + 1) / 2));
        c.style.transform = `translate3d(${x1 * ex * s}px, ${y2 * ey * s}px, 0) translate(-50%, -50%) scale(${s * (0.75 + depth * 0.25)})`;
        c.style.zIndex = String(Math.round(depth * 100));
        c.style.opacity = String((0.45 + depth * 0.55) * Math.min(1, q * 2.5));
      });
      raf = visible ? requestAnimationFrame(render) : 0;
    };

    let asked = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (!asked && e.intersectionRatio >= 0.4) {
          asked = true;
          if (start < 0) start = performance.now();
        }
        if (visible && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(render);
        }
      },
      { threshold: [0.05, 0.4] },
    );
    io.observe(el);
    render(performance.now());

    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) return;
      drag = { x: e.clientX, y: e.clientY, t: performance.now() };
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = "";
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const now = performance.now();
      const dt = Math.max(8, now - drag.t) / 1000;
      const dx = (e.clientX - drag.x) * 0.006;
      const dy = (e.clientY - drag.y) * 0.006;
      rotY += dx;
      rotX = Math.max(-0.9, Math.min(0.9, rotX - dy));
      vy = dx / dt;
      vx = -dy / dt;
      drag = { x: e.clientX, y: e.clientY, t: now };
    };
    const up = () => {
      if (!drag) return;
      drag = null;
      vy = Math.max(-4, Math.min(4, vy));
      vx = Math.max(-3, Math.min(3, vx));
      delete el.dataset.dragging;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  // Photos of the leads spread among the tiles.
  let pi = 0;
  let mi = 0;
  const tiles = Array.from({ length: COUNT }, (_, i) =>
    i % 3 === 0 && pi < people.length ? { kind: "person" as const, p: people[pi++] } : { kind: "moment" as const, m: moments[mi % moments.length], n: mi++ },
  );

  return (
    <section className="cult" id="studio" data-bg="white">
      <div className="wrap">
        <div className="split-head">
          <div className="split-head-title">
            <T text={label} className="eyebrow" />
            <Title text={title} />
          </div>
          <T as="p" text={text} className="body" delay={0.15} />
        </div>
      </div>
      <div ref={stage} className="sphere" aria-label="Pictures of studio life, drag to turn">
        {tiles.map((t, i) => (
          <div
            key={i}
            ref={(c) => {
              cards.current[i] = c;
            }}
            className="sphere-card"
          >
            <figure className="sphere-pic" style={vars({ "--ar": RATIOS[i], "--bg": t.kind === "person" ? t.p.bg : tints[t.n % tints.length] })}>
              {t.kind === "person" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={t.p.img} alt={`${t.p.name}, ${t.p.role}`} draggable={false} />
              ) : (
                <span className="sphere-mark">
                  <Mark size={48} bg={tintHex[t.n % tintHex.length]} morph period={9} phase={t.n * 1.3} />
                </span>
              )}
              <figcaption className="meta">{t.kind === "person" ? t.p.name : t.m}</figcaption>
            </figure>
          </div>
        ))}
      </div>
      <Rv kind="pop" className="cult-more" delay={0.2}>
        <Cta href="#contact" soft>
          {cta}
        </Cta>
      </Rv>
    </section>
  );
}
