"use client";
// Get in touch, as on kuix-wf2: the brief's first step as an ink card you
// can click straight into. Clicking or typing in a field (or Continue) opens
// the whole brief over the page, grown out of the card, with what was typed
// carried over and the same field in focus. Esc or Close shrinks it back.
// The layer is portalled to <body> so it sits over the bar too.
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { brief } from "@/content/home";
import { reducedMotion, Rv } from "../motion/reveal";
import { Cta } from "../ui/Cta";
import { Brief, type Contact } from "./Brief";

type Box = { top: number; right: number; bottom: number; left: number };
const FULL: Box = { top: 0, right: 0, bottom: 0, left: 0 };
const inset = (b: Box) => `inset(${b.top}px ${b.right}px ${b.bottom}px ${b.left}px round 12px)`;

export function ContactCard() {
  const card = useRef<HTMLFormElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const [contact, setContact] = useState<Contact>({});
  // shown: in the page at all; open: grown to full screen.
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const [from, setFrom] = useState<Box>(FULL);
  const field = useRef("name");
  const back = useRef<HTMLElement | null>(null);

  const boxOfCard = (): Box => {
    const r = card.current?.getBoundingClientRect();
    if (!r) return FULL;
    return { top: r.top, left: r.left, right: window.innerWidth - r.right, bottom: window.innerHeight - r.bottom };
  };

  const start = (name: string) => {
    if (shown) return;
    field.current = name;
    back.current = document.activeElement as HTMLElement | null;
    setFrom(boxOfCard());
    setShown(true);
  };

  const close = useCallback(() => {
    setFrom(boxOfCard());
    setOpen(false);
    // With no transition there is no transitionend to finish on.
    if (reducedMotion()) {
      setShown(false);
      back.current?.focus({ preventScroll: true });
    }
  }, []);

  // Grow on the frame after it appears; hold the page still while open.
  useEffect(() => {
    if (!shown) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => {
      setOpen(true);
      layer.current?.querySelector<HTMLInputElement>(`[name="${field.current}"]`)?.focus({ preventScroll: true });
    });
    return () => {
      cancelAnimationFrame(raf);
      root.style.overflow = prev;
    };
  }, [shown]);

  // Keys: Esc closes, Tab stays inside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !layer.current) return;
      const list = [...layer.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, select, textarea")].filter((el) => el.offsetParent !== null);
      if (!list.length) return;
      const [a, z] = [list[0], list[list.length - 1]];
      if (e.shiftKey && document.activeElement === a) (e.preventDefault(), z.focus());
      else if (!e.shiftKey && document.activeElement === z) (e.preventDefault(), a.focus());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // After the shrink, take it out of the page and give focus back.
  const onEnd = () => {
    if (open || !shown) return;
    setShown(false);
    back.current?.focus({ preventScroll: true });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    start(brief.contact.find((f) => !contact[f.name])?.name ?? "name");
  };

  return (
    <>
      <Rv as="div" className="contact-card-wrap">
        <form ref={card} className="contact-card on-ink" onSubmit={submit} aria-label="Start a project">
          <div className="contact-card-head meta">
            <span>Start a project</span>
            <span>01 / 03</span>
          </div>
          <div className="contact-card-fields">
            {brief.contact.map((f) => (
              <label key={f.name} className="brief-field">
                <span className="meta">
                  {f.label}
                  {f.required && " *"}
                </span>
                <input
                  className="field"
                  type={f.type}
                  autoComplete={f.auto}
                  value={contact[f.name] ?? ""}
                  onClick={() => start(f.name)}
                  onChange={(e) => {
                    setContact({ ...contact, [f.name]: e.target.value });
                    start(f.name);
                  }}
                />
              </label>
            ))}
          </div>
          <div className="contact-card-foot">
            <span className="meta">{brief.note}</span>
            <Cta type="submit" icon="right" soft>
              Continue
            </Cta>
          </div>
        </form>
      </Rv>

      {shown &&
        createPortal(
        <div
          ref={layer}
          className="brief-layer"
          role="dialog"
          aria-modal="true"
          aria-label="Start a project"
          data-open={open || undefined}
          style={{ clipPath: open ? inset(FULL) : inset(from) }}
          onTransitionEnd={(e) => e.target === layer.current && onEnd()}
        >
          <div className="brief-layer-inner">
            <div className="brief-layer-top">
              <span className="meta">Start a project</span>
              <button type="button" className="btn btn-line btn-s" onClick={close}>
                Close <span className="meta">Esc</span>
              </button>
            </div>
            <Brief contact={contact} setContact={setContact} />
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
