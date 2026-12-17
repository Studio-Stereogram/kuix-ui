"use client";
// Industries: the collection (a card grid, three a row, with a filter) and a
// sector's detail page (hero with the backdrop, key visual, story, impact
// bento, the work in that field).
import { useState } from "react";
import { caseList, industriesPage as ip, industryList } from "@/content/pages";
import { Rv } from "../motion/reveal";
import { Cta } from "../ui/Cta";
import { Closing } from "./Closing";
import { Head } from "./Head";
import { ImpactBento } from "./ImpactBento";
import { PageHero } from "./PageHero";
import { Related, slugify, Visual } from "./Parts";
import { Article, ArticleHero, SideItem, splitHeading } from "./Article";
import { SiteShell } from "./SiteShell";

export function IndustriesPage() {
  const [f, setF] = useState("All");
  const items = industryList.filter((x) => f === "All" || x.group === f);
  return (
    <SiteShell current="/industries/">
      <PageHero meta={ip.meta} title={ip.title} lead={ip.lead} forms={["torus", "cube", "capsule", "donut", "pyramid"]} palettes={["orange", "blue", "ruby", "green", "blue"]} />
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
      <Closing />
    </SiteShell>
  );
}

export function IndustryDetail({ slug }: { slug: string }) {
  const x = industryList.find((i) => i.slug === slug)!;
  const n = industryList.indexOf(x);
  const next = industryList[(n + 1) % industryList.length];
  const h = splitHeading(x.heading);
  const cases = caseList.filter((c) => c.industry === x.slug);
  return (
    <SiteShell current="/industries/">
      <ArticleHero meta="Industry" title={h.name} sub={h.sub} />
      <Article
        intro={x.lead}
        sections={x.story.map((b) => ({ id: slugify(b.title), title: b.title, text: b.text }))}
        aside={
          <>
            <div className="art-pair">
              <SideItem label="Projects">
                <span className="big art-num">{x.count}</span>
              </SideItem>
              <SideItem label="Sector">
                <span className="body art-val">{x.group}</span>
              </SideItem>
            </div>
            <SideItem label="In short">
              <span className="body art-val">{x.summary}</span>
            </SideItem>
            {cases.length > 0 && (
              <SideItem label="Case studies">
                <span className="tabs">
                  {cases.map((c) => (
                    <a key={c.slug} className="tab" href={`/work/${c.slug}/`}>{c.client}</a>
                  ))}
                </span>
              </SideItem>
            )}
          </>
        }
      />
      <ImpactBento impact={x.impact} simple />
      <Related label="Relevant case studies" title={`[Work in] ${x.name.toLowerCase()}.`} clients={x.related} meta="platform" aside={<Cta href={`/industries/${next.slug}/`} soft>{`Next: ${next.name}`}</Cta>} />
      <Closing />
    </SiteShell>
  );
}
