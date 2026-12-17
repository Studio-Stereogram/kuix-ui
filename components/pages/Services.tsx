"use client";
// Services: the collection page (four stages as full sections) and a stage's
// detail page. Both follow the type-page templates on the design canvas.
import { serviceList, servicesImpact, servicesPage } from "@/content/pages";
import { Related, Story, Visual } from "./Parts";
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
      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section">
            <Head label={servicesPage.indexLabel} title={servicesPage.indexTitle} text={servicesPage.indexText} />
            <div className="svc-list">
              {serviceList.map((s, i) => (
                <article key={s.slug} className="svc-block" data-flip={i % 2 === 1 || undefined}>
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
  return (
    <SiteShell current="/services/">
      <PageHero meta={`Services · ${s.n} ${s.title}`} title={s.heading} lead={s.lead} plain />
      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section sub-top">
            <Rv>
              <Visual t={s.tint} icon={s.icon} ratio="16 / 8" iconSize="22%" />
            </Rv>
            <div className="facts" style={vars({ "--n": 3 })}>
              <div className="fact">
                <span className="eyebrow">Phase</span>
                <span className="fact-text">{`${s.n} · ${s.title}`}</span>
              </div>
              <div className="fact">
                <span className="eyebrow">Includes</span>
                <span className="tabs">
                  {s.includes.map((x) => (
                    <span key={x} className="tab">{x}</span>
                  ))}
                </span>
              </div>
              <div className="fact fact-end">
                <span className="eyebrow">Typical length</span>
                <span className="fact-text">{s.length}</span>
              </div>
            </div>
          </section>
          <Story rows={s.story} />
        </div>
      </div>
      <Related label="In practice" title="[Work that] used it." clients={s.related} aside={<Cta href={`/services/${next.slug}/`} soft>{`Next: ${next.title}`}</Cta>} />
      <Closing />
    </SiteShell>
  );
}
