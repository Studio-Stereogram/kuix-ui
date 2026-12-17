"use client";
// Industries: the collection (a card grid, three a row, with a filter) and a
// sector's detail page (hero with the backdrop, key visual, story, impact
// bento, the work in that field).
import { useState } from "react";
import { industriesImpact, industriesPage as ip, industryList } from "@/content/pages";
import { Rv } from "../motion/reveal";
import { Cta } from "../ui/Cta";
import { Closing } from "./Closing";
import { Head } from "./Head";
import { ImpactBento } from "./ImpactBento";
import { PageHero } from "./PageHero";
import { Related, Story, Visual } from "./Parts";
import { SiteShell } from "./SiteShell";

export function IndustriesPage() {
  const [f, setF] = useState("All");
  const items = industryList.filter((x) => f === "All" || x.group === f);
  return (
    <SiteShell current="/industries/">
      <PageHero meta={ip.meta} title={ip.title} lead={ip.lead} forms={["torus", "cube", "capsule", "donut", "pyramid"]} />
      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section">
            <Head label={ip.indexLabel} title={ip.indexTitle} text={ip.indexText} />
            <div className="tabs team-filter" role="group" aria-label="Filter the sectors">
              {ip.filters.map((x) => (
                <button key={x} type="button" className="tab" aria-pressed={f === x} onClick={() => setF(x)}>
                  {x}
                </button>
              ))}
            </div>
            <div className="cards">
              {items.map((x, n) => (
                <Rv key={x.slug} delay={0.05 * (n % 3)}>
                  <a href={`/industries/${x.slug}/`} className="rcard">
                    <div className="rcard-img rcard-icon">
                      <Visual t={x.tint} icon={x.icon} kind="industry" />
                    </div>
                    <span className="eyebrow">{`${x.count} projects`}</span>
                    <span className="rcard-name">{x.name}</span>
                    <span className="body-s rcard-text">{x.summary}</span>
                  </a>
                </Rv>
              ))}
            </div>
          </section>
        </div>
      </div>
      <ImpactBento impact={industriesImpact} />
      <Closing />
    </SiteShell>
  );
}

export function IndustryDetail({ slug }: { slug: string }) {
  const x = industryList.find((i) => i.slug === slug)!;
  const n = industryList.indexOf(x);
  const next = industryList[(n + 1) % industryList.length];
  return (
    <SiteShell current="/industries/">
      <PageHero meta={`Industries · ${x.count} projects`} title={x.heading} lead={x.lead} forms={[["donut", "cube"], ["torus", "capsule"], ["cube", "cylinder"], ["octahedron", "donut"], ["cylinder", "torus"], ["capsule", "pyramid"]][n % 6] as never} />
      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section sub-top sub-top-solo">
            <Rv>
              <Visual t={x.tint} icon={x.icon} kind="industry" ratio="16 / 8" iconSize="18%" />
            </Rv>
          </section>
          <Story rows={x.story} />
        </div>
      </div>
      <ImpactBento impact={x.impact} />
      <Related label="Relevant case studies" title={`[Work in] ${x.name.toLowerCase()}.`} clients={x.related} meta="platform" aside={<Cta href={`/industries/${next.slug}/`} soft>{`Next: ${next.name}`}</Cta>} />
      <Closing />
    </SiteShell>
  );
}
