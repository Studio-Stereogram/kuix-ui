"use client";
// Services, in the shape of kuix-wf2: the heading holds on the left while the
// four stages sit along a large arc on the right. kuix-wf2 turned a wheel with
// the scroll; here the page scrolls normally and the stage nearest the middle
// of the screen is the one in full ink, the others fade back.
import { useEffect, useRef, useState } from "react";
import { ServiceIcon } from "../brand/icons";
import { T, vars } from "../motion/reveal";
import { Cta } from "../ui/Cta";

type Item = { title: string; icon: string; body: string; deliverables: string[] };

// Where each stage sits on the arc (px from the column's left edge, desktop).
const ARC_X = [0, 120, 120, 0];

export function ServicesArc({ label, title, text, cta, items }: { label: string; title: string; text: string; cta: string; items: Item[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.k));
        }),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="svc" id="services" data-bg="paper">
      <div className="wrap svc-grid">
        <div className="svc-head">
          <T text={label} className="eyebrow" />
          <T as="h2" text={title} className="display display-s" delay={0.05} />
          <T as="p" text={text} className="body" delay={0.15} />
          <div className="svc-cta">
            <Cta href="#contact" soft>
              {cta}
            </Cta>
          </div>
        </div>
        <ol className="svc-list">
          <span className="svc-arc" aria-hidden />
          {items.map((s, k) => (
            <li
              key={s.title}
              ref={(el) => {
                refs.current[k] = el;
              }}
              data-k={k}
              className="svc-item"
              data-on={active === k || undefined}
              style={vars({ "--x": `${ARC_X[k % ARC_X.length]}px` })}
            >
              <span className="svc-dot" aria-hidden />
              <span className="svc-icon">
                <ServiceIcon name={s.icon} />
              </span>
              <h3 className="svc-title">
                <span className="meta">{String(k + 1).padStart(2, "0")}</span>
                {s.title}
              </h3>
              <p className="body">{s.body}</p>
              <ul className="chips">
                {s.deliverables.map((d) => (
                  <li key={d} className="chip">
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
