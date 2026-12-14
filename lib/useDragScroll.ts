"use client";
// Sideways rails: trackpads, shift + wheel and touch already scroll them
// natively; this adds dragging with the mouse, and swallows the click that
// ends a drag so a card is not opened by accident.
import { useEffect, type RefObject } from "react";

export function useDragScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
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
  }, [ref]);
}
