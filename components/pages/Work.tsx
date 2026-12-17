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
import { Marquee, marks } from "../home/Marquee";
import { PageHero } from "./PageHero";
import { Related, Story, tint } from "./Parts";
import { SiteShell } from "./SiteShell";

const meta = (client: string) => work.items.find((w) => w.client === client)!;
const status = (s: "active" | "done") => (s === "active" ? "Active" : "Delivered");

// The client's logo: the placeholder mark from the homepage strip and the
// name, until the real SVG logos arrive.
function Logo({ client }: { client: string }) {
  const i = Math.max(0, trust.partners.findIndex((p) => client.startsWith(p)));
  return (
    <span className="case-logo">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        {marks[i % marks.length]}
      </svg>
      {client}
    </span>
  );
}

function Pic({ t, letter, ratio = "4 / 3", label, logo }: { t: Tint; letter?: string; ratio?: string; label?: string; logo?: string }) {
  return (
    <div className="rcard-img case-pic" style={vars({ "--bg": tint(t), "--ratio": ratio })} aria-hidden>
      {logo ? <Logo client={logo} /> : letter && <span>{letter}</span>}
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
      <PageHero title={c.heading} lead={c.lead} plain />
      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section sub-top">
            <Rv>
              <Pic t={c.tint} logo={c.client} ratio="16 / 8" label={m.platform} />
            </Rv>
            <div className="case-info">
              <div className="case-info-side">
                <div className="fact">
                  <span className="eyebrow">Industry</span>
                  <a className="case-info-big" href={`/industries/${ind.slug}/`}>{ind.name}</a>
                </div>
                <div className="case-info-pair">
                  <div className="fact">
                    <span className="eyebrow">Client</span>
                    <span className="fact-text">{c.client}</span>
                  </div>
                  <div className="fact">
                    <span className="eyebrow">Year</span>
                    <span className="fact-text">{c.year}</span>
                  </div>
                </div>
              </div>
              <div className="case-info-svc">
                <span className="eyebrow">Services</span>
                <div className="case-svc-grid">
                  {c.services.map((slug) => {
                    const sv = serviceList.find((x) => x.slug === slug)!;
                    return (
                      <div key={slug} className="case-svc">
                        <a className="case-svc-title" href={`/services/${slug}/`}>{sv.title}</a>
                        <span className="tabs">
                          {sv.includes.map((x) => (
                            <span key={x} className="tab">{x}</span>
                          ))}
                        </span>
                      </div>
                    );
                  })}
                </div>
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
