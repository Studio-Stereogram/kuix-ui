"use client";
// Parts the detail pages share: the picture placeholder, the story rows and
// the related cards.
import type { ReactNode } from "react";
import { work } from "@/content/home";
import type { Tint } from "@/content/pages";
import { IndustryIcon, ServiceIcon } from "../brand/icons";
import { T, vars } from "../motion/reveal";
import { Title } from "../motion/Title";
import { Head } from "./Head";

export const tint = (t: Tint, step = 300) => `var(--${t}-${step})`;

/** A soft palette field with the page's glyph, until the photo arrives. */
export function Visual({ t, icon, kind = "service", ratio = "4 / 3", iconSize }: { t: Tint; icon: string; kind?: "service" | "industry"; ratio?: string; iconSize?: string }) {
  return (
    <div className="sub-visual" style={vars({ "--bg": tint(t, 100), "--fg": tint(t, 500), "--ratio": ratio, "--icon": iconSize ?? "34%" })} aria-hidden>
      {kind === "service" ? <ServiceIcon name={icon} className="sub-visual-icon" /> : <IndustryIcon name={icon} className="sub-visual-icon" />}
    </div>
  );
}

export function Story({ rows, start = 1 }: { rows: { title: string; text: string[] }[]; start?: number }) {
  return (
    <section className="section story">
      {rows.map((b, n) => (
        <div key={b.title} className="story-row">
          <div className="story-head">
            <span className="eyebrow">{String(n + start).padStart(2, "0")}</span>
            <Title text={`[${b.title}]`} className="story-title" />
          </div>
          <div className="story-body">
            {b.text.map((p, k) => (
              <T key={k} as="p" text={p} className="body" delay={0.05 * k} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

/** Flip on once the Work pages exist; until then cards open the homepage list. */
export const WORK_PAGES = true;

const cardTints: Tint[] = ["green", "blue", "orange"];

/** Three case studies, image first: the related row on every detail page. */
export function Related({ label, title, clients, aside, meta = "sector" }: { label: string; title: string; clients: string[]; aside?: ReactNode; meta?: "sector" | "platform" }) {
  const items = clients.map((c) => work.items.find((w) => w.client === c)).filter((w): w is (typeof work.items)[number] => !!w);
  return (
    <div className="band" data-bg="paper">
      <div className="wrap">
        <section className="section">
          <Head label={label} title={title} aside={aside} />
          <div className="cards">
            {items.map((w, n) => (
              <a key={w.client} href={WORK_PAGES ? `/work/${slugify(w.client)}/` : "/#work"} className="rcard">
                <div className="rcard-img" style={vars({ "--bg": tint(cardTints[n % 3]) })} aria-hidden>
                  <span>{w.client.slice(0, 1)}</span>
                </div>
                <span className="eyebrow">{`${w.client} · ${meta === "sector" ? w.sector : w.platform}`}</span>
                <span className="rcard-name">{w.title}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
