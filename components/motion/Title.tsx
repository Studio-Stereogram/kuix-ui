"use client";
// A section title in the kuix-wf2 manner: Allo, all caps, large, set tight.
// It arrives letter by letter, each letter fading up a few pixels after the
// one before it (no masks, no blur, no skew). [Brackets] mark the lead in ink;
// the rest is muted, as in the design system's headlines. It never runs to
// more than two lines (maxLines): where the column is too narrow, the size
// steps down until it fits.
import { useEffect, useRef, type RefObject } from "react";
import { useSeen, vars } from "./reveal";

export function Title({ text, as = "h2", className, delay = 0, maxLines = 2 }: { text: string; as?: "h1" | "h2" | "h3"; className?: string; delay?: number; maxLines?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const on = useSeen(ref);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let width = -1;
    const fit = () => {
      if (Math.abs(el.offsetWidth - width) < 0.5) return;
      width = el.offsetWidth;
      el.style.fontSize = "";
      let size = parseFloat(getComputedStyle(el).fontSize);
      const ratio = parseFloat(getComputedStyle(el).lineHeight) / size || 0.92;
      while (el.offsetHeight > maxLines * size * ratio + 4 && size > 18) {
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
  }, [text, maxLines]);
  let i = 0;
  const parts = text.split(/(\[[^\]]+\])/).filter(Boolean);
  const Root = as;
  return (
    <Root ref={ref as RefObject<HTMLHeadingElement>} className={`caps-title ${className ?? ""}`} data-in={on || undefined} style={vars({ "--d": `${delay}s` })} aria-label={text.replace(/[[\]]/g, "")}>
      {parts.map((part, pi) => {
        const lead = part.startsWith("[");
        const words = (lead ? part.slice(1, -1) : part).split(/(\s+)/);
        return (
          <span key={pi} className={lead ? "lead" : undefined} aria-hidden>
            {words.map((w, wi) =>
              /^\s+$/.test(w) || !w ? (
                w ? " " : null
              ) : (
                <span key={wi} className="ct-w">
                  {[...w].map((c, ci) => (
                    <span key={ci} className="ct-c" style={vars({ "--i": i++ })}>
                      {c}
                    </span>
                  ))}
                </span>
              ),
            )}
          </span>
        );
      })}
    </Root>
  );
}
