"use client";
// The subpage hero: the homepage opening at 52vh on a collection page. The same title, the same
// centred column, and the same 3D backdrop placement on every page; only the
// forms change from page to page (forms). Pages without a backdrop (a
// detail page) sit on plain paper, 40vh, with the title on the left and
// the lead on the right, both left-aligned and without a meta line.
import { useMemo } from "react";
import { defaultScene } from "@/lib/splats/compose";
import type { Form, PaletteName, SplatScene } from "@/lib/splats/spec";
import { T } from "../motion/reveal";
import { Title } from "../motion/Title";
import { Backdrop } from "../splats/Backdrop";

export function PageHero({ meta, title, lead, forms, palettes, plain }: { meta?: string; title: string; lead: string; forms?: Form[]; palettes?: PaletteName[]; plain?: boolean }) {
  const scene: SplatScene = useMemo(
    () => ({
      ...defaultScene,
      shapes: defaultScene.shapes.map((s, i) => ({ ...s, form: forms ? forms[i % forms.length] : s.form, palette: palettes ? palettes[i % palettes.length] : s.palette })),
    }),
    [forms, palettes],
  );
  return (
    <div className="sub-hero" data-bg="paper" data-plain={plain || undefined}>
      {!plain && <Backdrop scene={scene} height="100%" />}
      {plain ? (
        <section className="hero sub-hero-in sub-hero-split">
          <Title as="h1" text={title} className="hero-title" delay={0.1} />
          <T as="p" text={lead} className="body" delay={0.3} />
        </section>
      ) : (
        <section className="hero sub-hero-in">
          {meta && <T text={meta} className="eyebrow" />}
          <Title as="h1" text={title} className="hero-title" delay={0.2} />
          <T as="p" text={lead} className="body" delay={0.4} />
        </section>
      )}
    </div>
  );
}
