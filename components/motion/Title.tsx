"use client";
// A section title in the kuix-wf2 manner: Allo, all caps, large, set tight,
// always on two lines. The lead ([brackets]) is the first line, in ink; the
// rest is the second line, muted. Each line stays whole: where the column is
// too narrow, the size steps down until both lines fit. Letters fade up one
// after another (no masks, no blur, no skew).
import { useEffect, useRef, type RefObject } from "react";
import { useSeen, vars } from "./reveal";

export function Title({ text, as = "h2", className, delay = 0 }: { text: string; as?: "h1" | "h2" | "h3"; className?: string; delay?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const on = useSeen(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let width = -1;
    const fit = () => {
      if (Math.abs(el.clientWidth - width) < 0.5) return;
      width = el.clientWidth;
      el.style.fontSize = "";
      let size = parseFloat(getComputedStyle(el).fontSize);
      const lines = [...el.querySelectorAll<HTMLElement>(".ct-line")];
      const wide = () => Math.max(...lines.map((l) => l.scrollWidth));
      while (wide() > el.clientWidth + 1 && size > 16) {
        size -= 1;
        el.style.fontSize = `${size}px`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(() => {
      width = -1;
      fit();
    });
    return () => ro.disconnect();
  }, [text]);

  const m = text.match(/^\[([^\]]+)\]\s*(.*)$/);
  const lines = m ? [m[1], m[2]] : [text];
  let i = 0;
  const Root = as;
  return (
    <Root ref={ref as RefObject<HTMLHeadingElement>} className={`caps-title ${className ?? ""}`} data-in={on || undefined} style={vars({ "--d": `${delay}s` })} aria-label={text.replace(/[[\]]/g, "")}>
      {lines.map((line, li) => (
        <span key={li} className={`ct-line${li === 0 && m ? " lead" : ""}`} aria-hidden>
          {[...line].map((c, ci) => (
            <span key={ci} className="ct-c" style={vars({ "--i": i++ })}>
              {c === " " ? " " : c}
            </span>
          ))}
        </span>
      ))}
    </Root>
  );
}
