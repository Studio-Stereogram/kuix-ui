"use client";
// A heading on the design system scale (no all caps): the lead ([brackets])
// in ink, the rest muted, wrapping naturally. Lines fade up one after
// another, like the rest of the text. The size comes from the class: a
// section head by default (48 / 50), Heading XL for an opening (hero-title,
// 80 / 80), Display for the closing (close-title, 64 / 64).
import { T } from "./reveal";

export function Title({ text, as = "h2", className, delay = 0 }: { text: string; as?: "h1" | "h2" | "h3"; className?: string; delay?: number }) {
  return <T as={as} text={text} className={`display ds-title ${className ?? ""}`} delay={delay} />;
}
