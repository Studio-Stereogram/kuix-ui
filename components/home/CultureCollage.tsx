"use client";
// Culture, as the floating gallery from kuix-wf2: pictures scattered around a
// short statement and a "Meet the team" button. kuix-wf2 spun them on a
// sphere with the scroll; here each one fades in on its own and then drifts
// very slowly in place. The studio leads are photos; the rest are tinted
// tiles with the mark until the office photos arrive.
import { Mark } from "../brand/Mark";
import { Rv, T, vars } from "../motion/reveal";
import { Cta } from "../ui/Cta";

type Person = { name: string; role: string; img: string; bg: string };

// x, y (share of the stage), width (px), aspect ratio, drift phase
const SPOTS = [
  { x: 0.03, y: 0.12, w: 180, r: 0.78 },
  { x: 0.2, y: 0.03, w: 150, r: 1.2 },
  { x: 0.13, y: 0.6, w: 210, r: 1 },
  { x: 0.33, y: 0.74, w: 160, r: 1.3 },
  { x: 0.68, y: 0.05, w: 200, r: 1.25 },
  { x: 0.84, y: 0.22, w: 160, r: 0.8 },
  { x: 0.62, y: 0.7, w: 150, r: 0.85 },
  { x: 0.8, y: 0.6, w: 220, r: 1.3 },
];
const tints = ["var(--green-300)", "var(--blue-300)", "var(--orange-300)", "var(--ruby-300)", "var(--green-100)"];
const tintHex = ["#b9e690", "#93e3d8", "#fec561", "#ffa988", "#e2fada"];

export function CultureCollage({ label, title, text, cta, people, moments }: { label: string; title: string; text: string; cta: string; people: Person[]; moments: string[] }) {
  // Alternate photos and tiles so the leads are spread around the statement.
  const tiles: ({ kind: "person"; p: Person } | { kind: "moment"; m: string; n: number })[] = [];
  let pi = 0;
  let mi = 0;
  for (let i = 0; i < SPOTS.length; i++) {
    if (i % 3 === 0 && pi < people.length) tiles.push({ kind: "person", p: people[pi++] });
    else tiles.push({ kind: "moment", m: moments[mi % moments.length], n: mi++ });
  }

  return (
    <section className="cult" id="studio" data-bg="white">
      <div className="cult-stage">
        {tiles.map((t, i) => {
          const s = SPOTS[i];
          return (
            <Rv
              key={i}
              as="figure"
              className="cult-tile"
              delay={0.1 + (i % 4) * 0.12}
              style={vars({ "--x": `${s.x * 100}%`, "--y": `${s.y * 100}%`, "--w": `${s.w}px`, "--ar": s.r, "--ph": `${-i * 1.7}s`, "--bg": t.kind === "person" ? t.p.bg : tints[t.n % tints.length] })}
            >
              <span className="cult-drift">
                {t.kind === "person" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.p.img} alt={`${t.p.name}, ${t.p.role}`} loading="lazy" />
                ) : (
                  <span className="cult-mark">
                    <Mark size={56} bg={tintHex[t.n % tintHex.length]} morph period={9} phase={t.n * 1.3} />
                  </span>
                )}
                <figcaption className="meta">{t.kind === "person" ? t.p.name : t.m}</figcaption>
              </span>
            </Rv>
          );
        })}
        <div className="cult-head">
          <T text={label} className="eyebrow" />
          <T as="h2" text={title} className="display display-s" delay={0.05} />
          <T as="p" text={text} className="body" delay={0.15} />
          <Rv kind="pop" delay={0.3}>
            <Cta href="#contact" soft>
              {cta}
            </Cta>
          </Rv>
        </div>
      </div>
    </section>
  );
}
