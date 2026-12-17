"use client";
// Work: the case-study collection (a card grid, three a row, filtered by
// status) and a case study (hero, key visual and facts, the story with an
// image pair, the impact bento, related work).
import { useState } from "react";
import { trust, work } from "@/content/home";
import { caseList, industryList, serviceList, workPage as wp, type Tint } from "@/content/pages";
import { Rv, vars } from "../motion/reveal";
import { Cta } from "../ui/Cta";
import { Closing } from "./Closing";
import { Head } from "./Head";
import { ImpactBento } from "./ImpactBento";
import { Marquee } from "../home/Marquee";
import { PageHero } from "./PageHero";
import { Related, Story, tint } from "./Parts";
import { SiteShell } from "./SiteShell";

const meta = (client: string) => work.items.find((w) => w.client === client)!;
const status = (s: "active" | "done") => (s === "active" ? "Active" : "Delivered");

function Pic({ t, letter, ratio = "4 / 3", label }: { t: Tint; letter?: string; ratio?: string; label?: string }) {
  return (
    <div className="rcard-img case-pic" style={vars({ "--bg": tint(t), "--ratio": ratio })} aria-hidden>
      {letter && <span>{letter}</span>}
      {label && <em className="meta">{label}</em>}
    </div>
  );
}

export function WorkPage() {
  const [f, setF] = useState("All");
  const items = caseList.filter((c) => f === "All" || status(meta(c.client).status) === f);
  return (
    <SiteShell current="/work/">
      <PageHero meta={wp.meta} title={wp.title} lead={wp.lead} forms={["cube", "torus", "cylinder", "capsule", "donut"]} palettes={["green", "ruby", "blue", "orange", "green"]} />
      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section">
            <Head label={wp.indexLabel} title={wp.indexTitle} text={wp.indexText} />
            <div className="tabs team-filter" role="group" aria-label="Filter the case studies">
              {wp.filters.map((x) => (
                <button key={x} type="button" className="tab" aria-pressed={f === x} onClick={() => setF(x)}>
                  {x}
                </button>
              ))}
            </div>
            <div className="cards">
              {items.map((c, n) => {
                const m = meta(c.client);
                return (
                  <Rv key={c.slug} delay={0.05 * (n % 3)}>
                    <a href={`/work/${c.slug}/`} className="rcard">
                      <Pic t={c.tint} letter={c.client.slice(0, 1)} />
                      <span className="eyebrow">{`${c.client} · ${m.sector} · ${m.year}`}</span>
                      <span className="rcard-name">{m.title}</span>
                    </a>
                  </Rv>
                );
              })}
            </div>
          </section>
        </div>
      </div>
      <div className="band sub-band" data-bg="paper">
        <div className="wrap">
          <section className="section logo-band">
            <Head label={wp.clientsLabel} title={wp.clientsTitle} text={wp.clientsText} />
            <Marquee names={trust.partners} />
          </section>
        </div>
      </div>
      <Closing />
    </SiteShell>
  );
}

export function CaseDetail({ slug }: { slug: string }) {
  const c = caseList.find((x) => x.slug === slug)!;
  const n = caseList.indexOf(c);
  const next = caseList[(n + 1) % caseList.length];
  const ind = industryList.find((i) => i.slug === c.industry)!;
  const m = meta(c.client);
  const pair: Tint[] = c.tint === "blue" ? ["green", "orange"] : c.tint === "green" ? ["blue", "orange"] : ["green", "blue"];
  return (
    <SiteShell current="/work/">
      <PageHero meta={`Work · Case study · ${status(m.status)}`} title={c.heading} lead={c.lead} plain />
      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section sub-top">
            <Rv>
              <Pic t={c.tint} letter={c.client.slice(0, 1)} ratio="16 / 8" label={m.platform} />
            </Rv>
            <div className="facts" style={vars({ "--n": 4 })}>
              <div className="fact">
                <span className="eyebrow">Client</span>
                <span className="fact-text">{c.client}</span>
              </div>
              <div className="fact">
                <span className="eyebrow">Services</span>
                <span className="tabs">
                  {c.services.map((s) => (
                    <a key={s} className="tab" href={`/services/${s}/`}>{serviceList.find((x) => x.slug === s)!.title}</a>
                  ))}
                </span>
              </div>
              <div className="fact">
                <span className="eyebrow">Industry</span>
                <span className="tabs">
                  <a className="tab" href={`/industries/${ind.slug}/`}>{ind.name}</a>
                </span>
              </div>
              <div className="fact fact-end">
                <span className="eyebrow">Year</span>
                <span className="fact-text">{c.year}</span>
              </div>
            </div>
          </section>
          <Story rows={c.story.slice(0, 1)} />
          <div className="case-pair">
            <Rv><Pic t={pair[0]} /></Rv>
            <Rv delay={0.08}><Pic t={pair[1]} /></Rv>
          </div>
          <Story rows={c.story.slice(1)} start={2} />
        </div>
      </div>
      <ImpactBento impact={c.impact} simple />
      <Related label="More work" title="[Related] projects." clients={c.related} aside={<Cta href={`/work/${next.slug}/`} soft>{`Next: ${next.client}`}</Cta>} />
      <Closing />
    </SiteShell>
  );
}
