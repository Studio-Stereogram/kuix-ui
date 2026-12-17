"use client";
// Culture: the About and Team page. The team with a filter, how the studio
// got here on the time dial, office life, and the partners.
import { useState } from "react";
import { studio } from "@/content/home";
import { culturePage as c } from "@/content/pages";
import { Rv } from "../motion/reveal";
import { Cta } from "../ui/Cta";
import { Closing } from "./Closing";
import { Head } from "./Head";
import { PageHero } from "./PageHero";
import { SiteShell } from "./SiteShell";
import { TimeDial } from "./TimeDial";

const lifeTints = ["green", "blue", "orange", "ruby"];

export function CulturePage() {
  const [f, setF] = useState("All");
  const team = c.team.filter((p) => f === "All" || p.group.includes(f));
  return (
    <SiteShell current="/culture/">
      <PageHero meta={c.meta} title={c.title} lead={c.lead} forms={["capsule", "donut", "pyramid", "octahedron", "cylinder"]} palettes={["ruby", "orange", "green", "ruby", "orange"]} />

      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section">
            <Head label={c.teamLabel} title={c.teamTitle} text={c.teamText} />
            <div className="tabs team-filter" role="group" aria-label="Filter the team">
              {c.filters.map((x) => (
                <button key={x} type="button" className="tab" aria-pressed={f === x} onClick={() => setF(x)}>
                  {x}
                </button>
              ))}
            </div>
            <div className="team-grid">
              {team.map((p, n) => (
                <Rv key={p.name} className="person" delay={0.04 * n}>
                  <div className="person-pic" style={{ background: `var(--${p.tint}-300)` }}>
                    {p.img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.img} alt="" loading="lazy" />
                    ) : (
                      <span aria-hidden>{p.name.slice(0, 1)}</span>
                    )}
                  </div>
                  <span className="person-name">{p.name}</span>
                  <span className="eyebrow">{p.role}</span>
                </Rv>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="band" data-bg="paper">
        <div className="wrap">
          <section className="section dial-section">
            <Head label={c.storyLabel} title={c.storyTitle} />
          </section>
        </div>
        <TimeDial items={c.milestones} />
      </div>

      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section">
            <Head label={c.lifeLabel} title={c.lifeTitle} aside={<Cta href="mailto:kuix@kuix.hu?subject=Joining%20KUIX" soft>{c.lifeCta}</Cta>} />
            <div className="life-grid">
              {studio.moments.map((m, n) => (
                <Rv key={m} className="life-tile" delay={0.05 * n}>
                  <div className="life-pic" style={{ background: `var(--${lifeTints[n % 4]}-300)` }} aria-hidden />
                  <span className="meta life-cap">{m}</span>
                </Rv>
              ))}
            </div>
          </section>
          <section className="section partners">
            <Head label={c.partnersLabel} title={c.partnersTitle} />
            <ul className="logo-grid">
              {c.partners.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <Closing />
    </SiteShell>
  );
}
