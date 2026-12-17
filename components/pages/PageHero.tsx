"use client";
// The subpage hero: the homepage opening at 52vh on a collection page. The same title, the same
// centred column, and the same 3D backdrop placement on every page; only the
// forms change from page to page (forms). Pages without a backdrop (a
// detail page) sit on plain paper, 40vh.
import { useMemo } from "react";
import { defaultScene } from "@/lib/splats/compose";
import type { Form, SplatScene } from "@/lib/splats/spec";
import { T } from "../motion/reveal";
import { Title } from "../motion/Title";
import { Backdrop } from "../splats/Backdrop";

export function PageHero({ meta, title, lead, forms, plain }: { meta: string; title: string; lead: string; forms?: Form[]; plain?: boolean }) {
  const scene: SplatScene = useMemo(
    () => (forms ? { ...defaultScene, shapes: defaultScene.shapes.map((s, i) => ({ ...s, form: forms[i % forms.length] })) } : defaultScene),
    [forms],
  );
  return (
    <div className="sub-hero" data-bg="paper" data-plain={plain || undefined}>
      {!plain && <Backdrop scene={scene} height="100%" />}
      <section className="hero sub-hero-in">
        <T text={meta} className="eyebrow" />
        <Title as="h1" text={title} className="hero-title" delay={0.2} />
        <T as="p" text={lead} className="body" delay={0.4} />
      </section>
    </div>
  );
}
