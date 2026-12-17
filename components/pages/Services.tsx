"use client";
// Services: the collection page (four stages as full sections) and a stage's
// detail page. Both follow the type-page templates on the design canvas.
import { work } from "@/content/home";
import { serviceList, servicesImpact, servicesPage, type Service, type Tint } from "@/content/pages";
import { ServiceIcon } from "../brand/icons";
import { Rv, T, vars } from "../motion/reveal";
import { Title } from "../motion/Title";
import { Cta } from "../ui/Cta";
import { Closing } from "./Closing";
import { Head } from "./Head";
import { ImpactBento } from "./ImpactBento";
import { PageHero } from "./PageHero";
import { SiteShell } from "./SiteShell";

export const tint = (t: Tint, step = 300) => `var(--${t}-${step})`;

function Visual({ s, wide }: { s: Service; wide?: boolean }) {
  return (
    <div className={`sub-visual${wide ? " sub-visual-wide" : ""}`} style={vars({ "--bg": tint(s.tint, 100), "--fg": tint(s.tint, 500) })} aria-hidden>
      <ServiceIcon name={s.icon} className="sub-visual-icon" />
    </div>
  );
}

export function ServicesPage() {
  return (
    <SiteShell current="/services/">
      <PageHero meta={servicesPage.meta} title={servicesPage.title} lead={servicesPage.lead} forms={["cylinder", "capsule", "octahedron", "torus", "cube"]} />
      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section">
            <Head label={servicesPage.indexLabel} title={servicesPage.indexTitle} text={servicesPage.indexText} />
            <div className="svc-list">
              {serviceList.map((s, i) => (
                <article key={s.slug} className="svc-block" data-flip={i % 2 === 1 || undefined}>
                  <Rv className="svc-visual-col">
                    <Visual s={s} />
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
  const related = s.related.map((c) => work.items.find((w) => w.client === c)!).filter(Boolean);
  const tints: Tint[] = ["green", "blue", "orange"];
  const next = serviceList[(i + 1) % serviceList.length];
  return (
    <SiteShell current="/services/">
      <PageHero meta={`Services · ${s.n} ${s.title}`} title={s.heading} lead={s.lead} plain />
      <div className="band" data-bg="white">
        <div className="wrap">
          <section className="section sub-top">
            <Rv>
              <Visual s={s} wide />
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
          <section className="section story">
            {s.story.map((b, n) => (
              <div key={b.title} className="story-row">
                <div className="story-head">
                  <span className="eyebrow">{String(n + 1).padStart(2, "0")}</span>
                  <Title text={`[${b.title}]`} as="h2" className="story-title" />
                </div>
                <div className="story-body">
                  {b.text.map((p, k) => (
                    <T key={k} as="p" text={p} className="body" delay={0.05 * k} />
                  ))}
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
      <div className="band" data-bg="paper">
        <div className="wrap">
          <section className="section">
            <Head label="In practice" title="[Work that] used it." aside={<Cta href={`/services/${next.slug}/`} soft>{`Next: ${next.title}`}</Cta>} />
            <div className="cards">
              {related.map((w, n) => (
                <a key={w.client} href="/#work" className="rcard">
                  <div className="rcard-img" style={vars({ "--bg": tint(tints[n % 3]) })} aria-hidden>
                    <span>{w.client.slice(0, 1)}</span>
                  </div>
                  <span className="eyebrow">{`${w.client} · ${w.sector}`}</span>
                  <span className="rcard-name">{w.title}</span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
      <Closing />
    </SiteShell>
  );
}
