"use client";
// The method as a timeline (components.css .tl): the hairline fills with the
// scroll, and each square dot switches on as the line reaches it.
import { useEffect, useRef, useState } from "react";
import { MethodIcon } from "../brand/icons";
import { clamp, reducedMotion, Rv, T, useOnScreen, vars } from "../motion/reveal";

type Step = { key: string; title: string; body: string };

export function Timeline({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const on = useOnScreen(root);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reducedMotion()) return setP(1);
    if (!on) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // Full when the foot of the list reaches 60% of the screen.
      setP(clamp((window.innerHeight * 0.6 - r.top) / r.height));
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [on]);

  return (
    <Rv className="panel tl" style={vars({ "--p": p })}>
      <div ref={root}>
        <div className="tl-line" aria-hidden>
          <span />
        </div>
        {steps.map((s, i) => (
          <div key={s.key} className="tl-step" data-on={p >= (i + 0.25) / steps.length || undefined}>
            <span className="tl-dot" aria-hidden />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="meta">{String(i + 1).padStart(2, "0")}</span>
              <T as="h3" text={s.title} className="title" delay={0.05} />
              <T as="p" text={s.body} className="body-s" delay={0.1} />
            </div>
            <Rv className="icon" kind="pop" delay={0.15}>
              <MethodIcon name={s.key} />
            </Rv>
          </div>
        ))}
      </div>
    </Rv>
  );
}
