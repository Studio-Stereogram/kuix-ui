"use client";
// The work rail: project cards in one row that runs past the right edge of
// the page, bottom-aligned at a few different heights (the stepped skyline
// of the reference). It scrolls sideways with a trackpad, shift + wheel,
// touch, or by dragging with the mouse. Each card carries the client's mark,
// the project title and its industry. Until case imagery arrives, the cards
// are filled from the design system's four palettes.
import { useEffect, useRef } from "react";
import { trust } from "@/content/home";
import { marks } from "./Marquee";

type Item = { client: string; title: string; sector: string; status: "active" | "done" };
const tints = ["green", "blue", "orange", "ruby"];
const steps = [1, 0.86, 0.78, 0.92];

export function WorkRail({ items, label }: { items: Item[]; label: string }) {
  const rail = useRef<HTMLDivElement>(null);
  const key = items.map((i) => i.client).join();

  useEffect(() => {
    rail.current?.scrollTo({ left: 0 });
  }, [key]);

  // Mouse drag; touch and trackpads already scroll natively.
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let x = 0;
    let left = 0;
    let down = false;
    let moved = false;
    const start = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = false;
      x = e.clientX;
      left = el.scrollLeft;
    };
    const move = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x;
      if (Math.abs(dx) > 4 && !moved) {
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.dataset.drag = "";
      }
      if (moved) el.scrollLeft = left - dx;
    };
    const end = () => {
      down = false;
      delete el.dataset.drag;
    };
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    el.addEventListener("pointerdown", start);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("pointerdown", start);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", end);
      el.removeEventListener("pointercancel", end);
      el.removeEventListener("click", click, true);
    };
  }, []);

  return (
    <div ref={rail} className="work-rail" role="region" aria-label={label} tabIndex={0}>
      {items.map((w, n) => {
        const i = trust.partners.findIndex((p) => w.client.startsWith(p));
        const t = tints[n % tints.length];
        return (
          <article
            key={w.client}
            className="work-card"
            style={{ ["--f" as string]: steps[n % steps.length], ["--bg" as string]: `var(--${t}-300)`, ["--mk" as string]: `var(--${t}-700)` }}
          >
            <svg className="work-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              {marks[(i < 0 ? n : i) % marks.length]}
            </svg>
            <div className="work-copy">
              <h3 className="title">{w.title}</h3>
              <span className="work-tag">{w.sector}</span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
