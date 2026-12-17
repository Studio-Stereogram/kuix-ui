"use client";
// The section head from the homepage: label and two-line title on the left,
// a short line of copy on the right.
import type { ReactNode } from "react";
import { T } from "../motion/reveal";
import { Title } from "../motion/Title";

export function Head({ label, title, text, aside }: { label: string; title: string; text?: string; aside?: ReactNode }) {
  return (
    <div className="split-head">
      <div className="split-head-title">
        <T text={label} className="eyebrow" />
        <Title text={title} />
      </div>
      {text && <T as="p" text={text} className="body" delay={0.15} />}
      {aside && <div className="split-head-aside">{aside}</div>}
    </div>
  );
}
