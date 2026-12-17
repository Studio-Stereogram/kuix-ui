"use client";
// The article layout for case studies and industries, after the sketch and
// the reference: on the 12-column grid, a 4-column side (33%) and an
// 8-column main column (67%).
//  - ArticleHero: the page type as a meta line in the side column; the name
//    and a short subtitle in the main column.
//  - Gallery: pictures in a row that runs off the right edge; scroll, swipe or
//    drag it sideways.
//  - Article: the side column stays in view (facts, then an index of the
//    sections, the current one in ink); the main column holds a large intro
//    and the sections.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Rv, T } from "../motion/reveal";
import { Title } from "../motion/Title";

/** "[Halcyon.] A loan decision in minutes." -> name "Halcyon", subtitle "A loan decision in minutes." */
export function splitHeading(h: string) {
  const m = h.match(/^\[([^\]]+)\]\s*(.*)$/);
  return m ? { name: m[1].replace(/\.$/, ""), sub: m[2] } : { name: h, sub: "" };
}

export function ArticleHero({ meta, title, sub }: { meta: string; title: string; sub?: string }) {
  return (
    <div className="band art-hero-band" data-bg="paper">
      <div className="wrap">
        <section className="art-hero">
          <T text={meta} className="eyebrow art-hero-meta" />
          <div className="art-hero-main">
            <Title as="h1" text={`[${title}]`} className="art-title" delay={0.1} />
            {sub && <T as="p" text={sub} className="title art-sub" delay={0.25} />}
          </div>
        </section>
      </div>
    </div>
  );
}

export function Gallery({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false, x0 = 0, s0 = 0, moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft;
      el.dataset.drag = "";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 3) moved = true;
      el.scrollLeft = s0 - dx;
    };
    const onUp = () => { down = false; delete el.dataset.drag; };
    const onClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); } };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);
  return (
    <div className="band" data-bg="paper">
      <div ref={ref} className="art-gallery" aria-label="Pictures from the project" role="group">
        {children}
      </div>
    </div>
  );
}

export type Section = { id: string; title: string; text: string[]; after?: ReactNode };

export function Article({ aside, intro, sections, label = "Sections" }: { aside: ReactNode; intro: string; sections: Section[]; label?: string }) {
  const [on, setOn] = useState(sections[0]?.id);
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (es) => {
        const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setOn(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [sections]);
  return (
    <div className="band" data-bg="paper">
      <div className="wrap">
        {/* The facts and the intro */}
        <section className="section art-top">
          <div className="art art-box">
            <aside className="art-side art-facts">{aside}</aside>
            <div className="art-main">
              <T as="p" text={intro} className="art-intro" />
            </div>
          </div>
        </section>
        {/* The index and the sections it points to */}
        <section className="section art art-body">
          <aside className="art-side">
            <nav className="art-index" aria-label={label}>
              <ol>
                {sections.map((s, n) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="meta" aria-current={on === s.id ? "true" : undefined}>
                      <span>{String(n + 1).padStart(2, "0")}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="art-main">
            {sections.map((s, n) => (
              <Rv key={s.id} as="div" className="art-sec">
                <div id={s.id} className="art-sec-head">
                  <span className="eyebrow">{String(n + 1).padStart(2, "0")}</span>
                  <h2 className="display display-s art-sec-title">{s.title}</h2>
                </div>
                <div className="art-sec-body">
                  {s.text.map((p, k) => (
                    <T key={k} as="p" text={p} className="title art-sec-text" delay={0.05 * k} />
                  ))}
                </div>
                {s.after}
              </Rv>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/** A labelled group in the side column: a meta label and its content. */
export function SideItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="art-item">
      <span className="eyebrow">{label}</span>
      {children}
    </div>
  );
}
