"use client";
// Industries, as the card row from kuix-wf2. There the cards swung along a
// curve while the page was held; here they sit in one row that you scroll
// sideways yourself (trackpad, shift + wheel, touch or mouse drag), and the
// page keeps scrolling normally. Each card takes one palette of the forms.
import { useRef } from "react";
import { IndustryIcon } from "../brand/icons";
import { Rv, T, vars } from "../motion/reveal";
import { useDragScroll } from "@/lib/useDragScroll";

type Item = { name: string; icon: string; count: number; body: string };
const palettes = ["green", "blue", "orange", "ruby"];

export function IndustryRail({ label, title, text, items }: { label: string; title: string; text: string; items: Item[] }) {
  const rail = useRef<HTMLDivElement>(null);
  useDragScroll(rail);
  return (
    <section className="ind" id="industries" data-bg="paper">
      <div className="wrap">
        <div className="split-head">
          <div className="split-head-title">
            <T text={label} className="eyebrow" />
            <T as="h2" text={title} className="display display-s" delay={0.05} />
          </div>
          <T as="p" text={text} className="body" delay={0.15} />
        </div>
      </div>
      <div ref={rail} className="ind-rail" role="region" aria-label={label} tabIndex={0}>
        {items.map((d, n) => {
          const p = palettes[n % palettes.length];
          return (
            <Rv key={d.name} as="article" className="ind-card" delay={Math.min(n, 3) * 0.08} style={vars({ "--bg": `var(--${p}-300)`, "--mk": `var(--${p}-800)` })}>
              <div className="ind-top meta">
                <span>({String(n + 1).padStart(2, "0")})</span>
                <span>{d.count} projects</span>
              </div>
              <span className="ind-icon">
                <IndustryIcon name={d.icon} />
              </span>
              <div className="ind-copy">
                <h3 className="title">{d.name}</h3>
                <p className="body-s">{d.body}</p>
              </div>
            </Rv>
          );
        })}
      </div>
    </section>
  );
}
