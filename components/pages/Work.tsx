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
import { Related, slugify, tint } from "./Parts";
import { Article, ArticleHero, Gallery, SideItem, splitHeading } from "./Article";
import { SiteShell } from "./SiteShell";
import { IndustryIcon } from "../brand/icons";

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

function Pic({ t, letter, ratio = "4 / 3", label, logo, tag, icon }: { t: Tint; letter?: string; ratio?: string; label?: string; logo?: string; tag?: string; icon?: string }) {
  return (
    <div className="rcard-img case-pic" style={vars({ "--bg": tint(t), "--ratio": ratio })} aria-hidden>
      {tag && <i className="tab case-tag">{tag}</i>}
      {icon && <IndustryIcon name={icon} className="case-ind-icon" />}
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
            <Head label={wp.indexLabel} title={wp.indexTitle} />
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
                      <Pic t={c.tint} letter={c.client.slice(0, 1)} tag={m.sector} icon={industryList.find((x) => x.slug === c.industry)?.icon} />
                      <span className="rcard-row">
                        <span className="rcard-name">{m.title}</span>
                        <span className="meta rcard-year">{m.year}</span>
                      </span>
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
            <Head label={wp.clientsLabel} title={wp.clientsTitle} />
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
  const h = splitHeading(c.heading);
  const pics: Tint[] = c.tint === "blue" ? ["green", "orange"] : c.tint === "green" ? ["blue", "orange"] : ["green", "blue"];
  return (
    <SiteShell current="/work/">
      <ArticleHero meta="Case study" title={h.name} sub={h.sub} />
      <Gallery>
        <Pic t={c.tint} logo={c.client} ratio="3 / 2" label={m.platform} />
        <Pic t={pics[0]} ratio="3 / 2" />
        <Pic t={pics[1]} ratio="3 / 2" />
      </Gallery>
      <Article
        intro={c.lead}
        sections={c.story.map((b) => ({ id: slugify(b.title), title: b.title, text: b.text }))}
        aside={
          <>
            <SideItem label="Services">
              <span className="tabs">
                {c.services.map((s) => (
                  <a key={s} className="tab" href={`/services/${s}/`}>{serviceList.find((x) => x.slug === s)!.title}</a>
                ))}
              </span>
            </SideItem>
            <SideItem label="Industry">
              <span className="tabs">
                <a className="tab" href={`/industries/${ind.slug}/`}>{ind.name}</a>
              </span>
            </SideItem>
            <>
              <SideItem label="Client">
                <span className="body art-val">{c.client}</span>
              </SideItem>
              <SideItem label="Year">
                <span className="body art-val">{c.year}</span>
              </SideItem>
            </>
          </>
        }
      />
      <ImpactBento impact={c.impact} simple />
      <Related label="More work" title="[Related] projects." clients={c.related} aside={<Cta href={`/work/${next.slug}/`} soft>{`Next: ${next.client}`}</Cta>} />
      <Closing />
    </SiteShell>
  );
}
