"use client";
// The homepage: the kuix-wf site's sections (hero, approach, method,
// services, work, industries, studio, testimonials, contact) set in the KUIX
// visual language. One backdrop (the opening), sections on hairlines, panels
// on an 8px grid, and a centred close with the brief.
import { useState } from "react";
import { approach, contact, footer, hero, impact, industries, method, nav, services, studio, trust, voices, work } from "@/content/home";
import { Mark } from "../brand/Mark";
import { ServiceIcon } from "../brand/icons";
import { Picture } from "../media/Picture";
import { Counter, Rv, T, vars } from "../motion/reveal";
import { Shell } from "../shell/Shell";
import { Backdrop } from "../splats/Backdrop";
import { Brief } from "./Brief";
import { Chat } from "./Chat";
import { Marquee } from "./Marquee";
import { MethodWave } from "./MethodWave";

// Tints cycle in the language's order when several sit side by side.
const tints = ["var(--mist)", "var(--sand)", "var(--sage)", "var(--apricot)", "var(--lilac)"];
const tintHex = ["#d0d9e1", "#e7dfcb", "#cdd6ae", "#f1cba6", "#dad0f3"];

function Head({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <div className="section-head">
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <T text={label} className="eyebrow" />
        <T as="h2" text={title} className="display" delay={0.05} />
      </div>
      {text && <T as="p" text={text} className="body" delay={0.15} />}
    </div>
  );
}

export function Home() {
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");
  const shown = work.items.filter((w) => filter === "all" || w.status === filter);
  const count = (s: "active" | "done") => work.items.filter((w) => w.status === s).length;

  return (
    <Shell
      nav={nav}
      cta={{ label: hero.cta, href: "#contact" }}
      footer={{ line: "Design and development studio", email: contact.email, address: contact.address, mapUrl: contact.mapUrl, social: contact.social, full: footer }}
    >
      {/* The opening: one centred column over the backdrop */}
      <Backdrop />
      <div className="opening">
      <section className="hero">
        <div className="hero-mark">
          <Mark size={72} morph period={8} label="KUIX" />
        </div>
        <T text={hero.label} className="eyebrow" delay={0.25} />
        <T as="h1" text={hero.title} className="display" delay={0.3} />
        <T as="p" text={hero.text} className="body" delay={0.5} />
        <Rv kind="pop" className="row" delay={0.9}>
          <a className="btn" href="#contact">
            {hero.cta}
          </a>
          <a className="btn btn-line" href="#work">
            {hero.more}
          </a>
        </Rv>
        <Rv kind="pop" className="hero-latest" delay={1.2}>
          <a className="pill" href="#work">
            <span>
              <span className="meta">{hero.latest.label} · </span>
              <b>{hero.latest.client}:</b> {hero.latest.title}
            </span>
            <span className="btn btn-s">Read it</span>
          </a>
        </Rv>
      </section>

      {/* The foot of the opening: who we've built for, their logos drifting by */}
      <div className="hero-foot">
        <div className="wrap">
          <T as="p" text={trust.line} className="body-s" delay={1.1} />
        </div>
        <Marquee names={trust.partners} />
      </div>
      </div>

      {/* Approach: the statement, and the three things that carry it */}
      <div className="wrap" id="approach">
        <section className="section">
          <Rv kind="rule" className="rule" />
          <Head label={approach.label} title={approach.title} text={approach.text} />
          <div className="grid grid-3">
            {approach.pillars.map((p, n) => (
              <Rv key={p.title} as="figure" className="photo pillar" style={vars({ "--bg": tints[n] })} delay={n * 0.07}>
                <span className="pillar-mark">
                  <Mark size={96} bg={tintHex[n]} morph period={9} phase={n * 1.3} />
                </span>
                <figcaption>
                  <T as="span" text={p.title} className="title" delay={0.2 + n * 0.07} />
                  <T as="span" text={p.body} className="body-s" delay={0.25 + n * 0.07} />
                </figcaption>
              </Rv>
            ))}
          </div>
        </section>
      </div>

      {/* Method: the line that finds its shape, on a short hold */}
      <MethodWave label={method.label} title={method.title} text={method.text} steps={method.steps} />

      {/* Services: four cards */}
      <div className="wrap" id="services">
        <section className="section">
          <Rv kind="rule" className="rule" />
          <Head label={services.label} title={services.title} text={services.text} />
          <div className="grid grid-4">
            {services.items.map((s, n) => (
              <Rv key={s.title} className="panel card" delay={n * 0.07}>
                <span className="meta">{String(n + 1).padStart(2, "0")}</span>
                <span className="icon">
                  <ServiceIcon name={s.icon} />
                </span>
                <T as="h3" text={s.title} className="title" delay={0.15 + n * 0.07} />
                <T as="p" text={s.body} className="body-s" delay={0.2 + n * 0.07} />
                <div className="chips">
                  {s.deliverables.map((d) => (
                    <span key={d} className="chip">
                      {d}
                    </span>
                  ))}
                </div>
              </Rv>
            ))}
          </div>
        </section>
      </div>

      {/* Work: the project board, with the numbers under it */}
      <div className="wrap" id="work">
        <section className="section split-wide">
          <Rv kind="rule" className="rule" />
          <div className="sticky" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <T text={work.label} className="eyebrow" />
            <T as="h2" text={work.title} className="display display-s" delay={0.05} />
            <T as="p" text={work.text} className="body" delay={0.15} />
            <Rv kind="pop" className="tabs" role="group" aria-label="Filter projects" delay={0.2}>
              {(["all", "active", "done"] as const).map((f) => (
                <button key={f} type="button" className="tab" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {f === "all" ? "All" : work.status[f]}
                  <span>{f === "all" ? work.items.length : count(f)}</span>
                </button>
              ))}
            </Rv>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Rv className="panel">
              <div className="rows-head">
                <span className="live" /> <span className="meta">Project board</span>
              </div>
              <div className="rows">
                {shown.map((w) => (
                  <div key={w.client} className="rows-row">
                    <span>
                      <b>{w.client}</b> · {w.platform}
                    </span>
                    <span>{w.sector}</span>
                    <span className="status" data-status={w.status}>
                      {w.year}
                    </span>
                  </div>
                ))}
              </div>
            </Rv>
            <div className="grid grid-3">
              {impact.map((m, n) => (
                <Rv key={m.label} className="panel metric" delay={n * 0.07}>
                  <b>{m.label}</b>
                  <Counter value={m.value} suffix={m.suffix} className="big" />
                  <span className="meta">{m.note}</span>
                </Rv>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Industries: six panels, each with its count as a row of squares */}
      <div className="wrap" id="industries">
        <section className="section">
          <Rv kind="rule" className="rule" />
          <Head label={industries.label} title={industries.title} text={industries.text} />
          <div className="grid grid-3">
            {industries.items.map((d, n) => (
              <Rv key={d.name} className="panel card" delay={(n % 3) * 0.07}>
                <div className="industry-top">
                  <T as="h3" text={d.name} className="title" delay={0.15} />
                  <span className="meta">{d.count} projects</span>
                </div>
                <T as="p" text={d.body} className="body-s" delay={0.2} />
                <div className="dotrow" style={{ marginTop: "auto", paddingTop: 12 }} aria-hidden>
                  {Array.from({ length: d.count }, (_, i) => (
                    <span key={i} style={vars({ "--i": i })} />
                  ))}
                </div>
              </Rv>
            ))}
          </div>
        </section>
      </div>

      {/* The studio: the leads, the values, and placeholder tiles for photos */}
      <div className="wrap" id="studio">
        <section className="section">
          <Rv kind="rule" className="rule" />
          <Head label={studio.label} title={studio.title} text={studio.text} />
          <div className="grid grid-3 leads">
            {studio.people.map((p, n) => (
              <Rv key={p.name} className="panel lead-card" delay={n * 0.07}>
                <Picture src={p.img} bg={p.bg} size={52} halftone />
                <span style={{ display: "flex", flexDirection: "column" }}>
                  <b className="body-s" style={{ color: "var(--ink)" }}>
                    {p.name}
                  </b>
                  <span className="meta">{p.role}</span>
                </span>
              </Rv>
            ))}
          </div>
          <div className="grid grid-4" style={{ marginTop: 8 }}>
            {studio.values.map((v, n) => (
              <Rv key={v.title} className="panel card" delay={n * 0.07}>
                <span className="status meta">{String(n + 1).padStart(2, "0")}</span>
                <T as="h3" text={v.title} className="title" delay={0.15 + n * 0.07} />
                <T as="p" text={v.body} className="body-s" delay={0.2 + n * 0.07} />
              </Rv>
            ))}
          </div>
          <div className="grid grid-4 tiles" style={{ marginTop: 8 }}>
            {studio.moments.map((m, n) => (
              <Rv key={m} as="figure" className="photo" style={vars({ "--bg": tints[(n + 3) % 5] })} delay={n * 0.07}>
                <span className="pillar-mark">
                  <Mark size={72} bg={tintHex[(n + 3) % 5]} morph period={9} phase={n * 1.3} />
                </span>
                <figcaption>{m}</figcaption>
              </Rv>
            ))}
          </div>
        </section>
      </div>

      {/* What clients say: the threads behind two testimonials */}
      <div className="wrap" id="voices">
        <section className="section">
          <Rv kind="rule" className="rule" />
          <Head label={voices.label} title={voices.title} text={voices.text} />
          <div className="grid grid-2">
            {voices.chats.map((c, n) => (
              <Chat key={c.them} {...c} delay={n * 0.07} />
            ))}
          </div>
        </section>
      </div>

      {/* Get in touch: the statement on the left, the brief on the right.
          A full screen of paper that lifts off the footer beneath it. */}
      <div className="close-screen" id="contact">
        <div className="wrap">
          <section className="section close">
            <Rv kind="rule" className="rule" />
            <div className="close-head">
              <T text={contact.label} className="eyebrow" />
              <T as="h2" text={contact.title} className="display close-title" delay={0.05} />
              <T as="p" text={contact.text} className="body" delay={0.15} />
              <div className="close-who">
                <div className="faces">
                  {studio.people.map((p) => (
                    <Picture key={p.name} src={p.img} bg={p.bg} size={48} halftone />
                  ))}
                </div>
                <T as="p" text={contact.small} className="small" delay={0.2} />
              </div>
            </div>
            <Brief />
          </section>
        </div>
      </div>
    </Shell>
  );
}
