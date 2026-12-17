"use client";
// Services: the collection page (four stages as full sections) and a stage's
// detail page. Both follow the type-page templates on the design canvas.
import { serviceList, servicesImpact, servicesPage } from "@/content/pages";
import { Related, Visual, slugify, tint } from "./Parts";
import { Article, ArticleHero, SideItem, splitHeading } from "./Article";
import type { Tint } from "@/content/pages";
import { Rv, T, vars } from "../motion/reveal";
import { Title } from "../motion/Title";
import { Cta } from "../ui/Cta";
import { Closing } from "./Closing";
import { Head } from "./Head";
import { ImpactBento } from "./ImpactBento";
import { PageHero } from "./PageHero";
import { SiteShell } from "./SiteShell";

export function ServicesPage() {
  return (
    <SiteShell current="/services/">
      <PageHero meta={servicesPage.meta} title={servicesPage.title} lead={servicesPage.lead} forms={["cylinder", "capsule", "octahedron", "torus", "cube"]} palettes={["blue", "ruby", "orange", "blue", "ruby"]} />
      <div className="band" data-bg="paper">
        <div className="wrap">
          <section className="section">
            <Head label={servicesPage.indexLabel} title={servicesPage.indexTitle} text={servicesPage.indexText} />
            <div className="svc-list">
              {serviceList.map((s, i) => (
                <article key={s.slug} className="svc-block" data-flip={i % 2 === 1 || undefined} style={vars({ "--i": i })}>
                  <Rv className="svc-visual-col">
                    <Visual t={s.tint} icon={s.icon} />
                  </Rv>
                  <div className="svc-text">
                    <T text={`${s.n} · Stage ${i + 1} of 4`} className="eyebrow" />
                    <Title text={`[${s.title}]`} />
                    <T as="p" text={s.summary} className="body" delay={0.1} />
                    <ul className="svc-subs" aria-label={`${s.title} includes`}>
                      {s.includes.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <Cta href={`/services/${s.slug}/`} soft>{`Explore ${s.title.toLowerCase()}`}</Cta>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
      <ImpactBento impact={servicesImpact} />
      <Closing />
    </SiteShell>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const s = serviceList.find((x) => x.slug === slug)!;
  const i = serviceList.indexOf(s);
  const next = serviceList[(i + 1) % serviceList.length];
  const h = splitHeading(s.heading);
  return (
    <SiteShell current="/services/">
      <ArticleHero meta="Service" title={h.name} sub={h.sub} />
      <Article
        intro={s.lead}
        sections={s.story.map((b) => ({ id: slugify(b.title), title: b.title, text: b.text }))}
        aside={
          <>
            <SideItem label="Phase">
              <span className="body art-val">{`${s.n} · ${s.title}`}</span>
            </SideItem>
            <SideItem label="Includes">
              <span className="tabs">
                {s.includes.map((x) => (
                  <span key={x} className="tab">{x}</span>
                ))}
              </span>
            </SideItem>
            <SideItem label="Typical length">
              <span className="body art-val">{s.length}</span>
            </SideItem>
          </>
        }
      />
      <Related label="In practice" title="[Work that] used it." clients={s.related} />
      <Closing />
      <NextCta label={`Next service · ${next.n}`} title={next.heading} href={`/services/${next.slug}/`} t={next.tint} />
    </SiteShell>
  );
}

// The next stage, after the form: a full-width picture with a title and one
// call to action. The tint stands in for the photo until it arrives.
function NextCta({ label, title, href, t }: { label: string; title: string; href: string; t: Tint }) {
  return (
    <section className="next-cta" data-bg="white" style={vars({ "--bg": tint(t) })}>
      <div className="next-cta-img" aria-hidden />
      <div className="wrap next-cta-in">
        <T text={label} className="eyebrow" />
        <Title text={title} className="next-cta-title" />
        <Cta href={href}>Next service</Cta>
      </div>
    </section>
  );
}
