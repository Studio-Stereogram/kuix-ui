"use client";
// The homepage: the kuix-wf site's sections (hero, method,
// services, work, industries, studio, testimonials, contact) set in the KUIX
// visual language. One backdrop (the opening), sections on hairlines, panels
// on an 8px grid, and a centred close with the brief.
import { useEffect, useState } from "react";
import { contact, footer, hero, impact, industries, method, nav, services, studio, trust, voices, work } from "@/content/home";
import { Mark } from "../brand/Mark";
import { IndustryIcon, ServiceIcon } from "../brand/icons";
import { Picture } from "../media/Picture";
import { Counter, Rv, T, vars } from "../motion/reveal";
import { Shell } from "../shell/Shell";
import { Backdrop } from "../splats/Backdrop";
import { Cta } from "../ui/Cta";
import { ContactCard } from "./ContactCard";
import { HeroPrompt } from "./HeroPrompt";
import { Chat } from "./Chat";
import { Marquee } from "./Marquee";
import { MethodWave } from "./MethodWave";

// Tints cycle in the language's order when several sit side by side.
const tints = ["var(--mist)", "var(--sand)", "var(--sage)", "var(--apricot)", "var(--lilac)"];
// The service blocks: one colour from each 3D palette, warm to cool.
// A cool scale through the green and blue palettes of the 3D forms; the last is dark, so it takes paper text.
// Four blocks, one 500 from each form palette (design system).
const stageTints = ["var(--blue-500)", "var(--ruby-500)", "var(--orange-500)", "var(--green-500)"];
// The icon frame: one step darker in the same palette.
const stageLines = ["var(--blue-700)", "var(--ruby-700)", "var(--orange-700)", "var(--green-700)"];
// The impact numbers: the 300 of three form palettes, ink on top.
const statTints = ["var(--green-300)", "var(--blue-300)", "var(--orange-300)"];

// The client threads as a stack: the front one is read, the one behind tilts out;
// they trade places every few seconds, or on a click.
function ChatStack({ chats }: { chats: (typeof voices)["chats"] }) {
  const [front, setFront] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setFront((f) => (f + 1) % chats.length), 7000);
    return () => window.clearInterval(id);
  }, [chats.length]);
  return (
    <div className="tm-stack">
      {chats.map((c, n) => {
        const pos = (n - front + chats.length) % chats.length;
        return (
          <div key={c.them} className="tm-card" data-pos={pos} aria-hidden={pos !== 0 || undefined} onClick={() => pos !== 0 && setFront(n)}>
            <Chat {...c} />
          </div>
        );
      })}
    </div>
  );
}

const tintHex = ["#d0d9e1", "#e7dfcb", "#cdd6ae", "#f1cba6", "#dad0f3"];

function Head({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <div className="section-head">
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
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
      <div className="opening" data-bg="paper">
      <section className="hero">
        <T as="h1" text={hero.title} className="display" delay={0.3} />
        <T as="p" text={hero.text} className="body" delay={0.5} />
        <Rv kind="pop" className="hero-prompt" delay={0.7}>
          <HeroPrompt question={hero.prompt.question} prompt={hero.prompt.text} />
        </Rv>
        <Rv kind="pop" className="row hero-ctas" delay={0.9}>
          <Cta href="#contact" icon="chat">
            {hero.cta}
          </Cta>
          <Cta href="#work" soft>
            {hero.more}
          </Cta>
        </Rv>
        <Rv kind="pop" className="hero-leads" delay={1.1}>
          <span className="hero-leads-faces">
            {studio.people.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.name} src={p.img} alt={p.name} width={64} height={80} />
            ))}
          </span>
          <span className="hero-leads-text">
            <span className="body-s">{hero.leads.text}</span>
            <a className="link-arrow" href="#studio">
              {hero.leads.link}
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.15" aria-hidden>
                <path d="M3 8h10M9.5 4.5 13 8l-3.5 3.5" />
              </svg>
            </a>
          </span>
        </Rv>
      </section>

      {/* The foot of the opening: who we've built for, their logos drifting by */}
      <div className="hero-foot">
        <Marquee names={trust.partners} />
      </div>
      </div>

      {/* Method: the line that finds its shape, on a short hold */}
      <MethodWave label={method.label} title={method.title} steps={method.steps} />

      {/* Services: four cards */}
      <div className="band" data-bg="white" id="services">
        <div className="wrap">
          <section className="section screen services-screen">
            <Head label={services.label} title={services.title} />
            {/* Four colour blocks, edge to edge, no radius: a scale through the
                palettes of the 3D forms, warm to cool. */}
            <div className="stages">
              {services.items.map((s, n) => (
                <Rv key={s.title} as="article" className="stage" style={vars({ "--bg": stageTints[n % stageTints.length], "--edge": stageLines[n % stageLines.length] })} delay={n * 0.07}>
                  <span className="stage-icon">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <div className="stage-foot">
                    <T as="h3" text={s.title} className="stage-title" delay={0.15 + n * 0.07} />
                    <T as="p" text={s.body} className="body-s" delay={0.2 + n * 0.07} />
                  </div>
                </Rv>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Work: the project board, with the numbers under it */}
      <div className="band" data-bg="white" id="work">
        <div className="wrap">
          <section className="section screen split-wide">
            <div className="sticky" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <T text={work.label} className="eyebrow" />
              <T as="h2" text={work.title} className="display display-s" delay={0.05} />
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
            </div>
          </section>
        </div>
      </div>

      {/* Industries: the heading holds still on the left while the cards run past on the right */}
      <div className="band" data-bg="paper" id="industries">
        <div className="wrap">
          <section className="section screen industries">
            <div className="sticky industries-head">
              <T text={industries.label} className="eyebrow" />
              <T as="h2" text={industries.title} className="display display-s" delay={0.05} />
              <T as="p" text={industries.text} className="body" delay={0.15} />
            </div>
            <div className="industry-list">
              {industries.items.map((d, n) => (
                <Rv key={d.name} as="article" className="panel industry" delay={(n % 2) * 0.07}>
                  <span className="industry-icon">
                    <IndustryIcon name={d.icon} />
                  </span>
                  <div className="industry-copy">
                    <div className="industry-top">
                      <T as="h3" text={d.name} className="title" delay={0.15} />
                      <span className="meta">{d.count} projects</span>
                    </div>
                    <T as="p" text={d.body} className="body-s" delay={0.2} />
                  </div>
                </Rv>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* The studio: the leads, the values, and placeholder tiles for photos */}
      <div className="band" data-bg="white" id="studio">
        <div className="wrap">
          <section className="section screen">
            <Head label={studio.label} title={studio.title} />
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
      </div>

      {/* What clients say: the threads behind two testimonials */}
      <div className="band" data-bg="paper"><div className="voices-box" id="voices">
        <div className="wrap">
          <section className="section screen">
            <Head label={voices.label} title={voices.title} />
            {/* The impact bento: the client threads stacked on the left, the numbers beside them */}
            <div className="bento">
              <Rv className="bento-card bento-chat">
                <span className="meta bento-note">Messages</span>
                <ChatStack chats={voices.chats} />
              </Rv>
              {impact.map((m, n) => (
                <Rv key={m.label} className={`bento-card bento-stat${n === 0 ? " bento-wide" : ""}`} style={vars({ "--bg": statTints[n % statTints.length] })} delay={0.07 + n * 0.07}>
                  <span className="meta bento-note">{m.note}</span>
                  <div className="bento-stat-body">
                    <Counter value={m.value} suffix={m.suffix} className="big" />
                    <T as="p" text={m.label} className="body" delay={0.2 + n * 0.07} />
                  </div>
                </Rv>
              ))}
            </div>
          </section>
        </div>
      </div></div>

      {/* Get in touch: the statement on the left, the brief on the right.
          A full screen of paper that lifts off the footer beneath it. */}
      <div className="close-screen" id="contact" data-bg="white">
        <div className="close-box">
        <div className="wrap">
          <section className="section close">
            <div className="close-head">
              <T text={contact.label} className="eyebrow" />
              <T as="h2" text={contact.title} className="display close-title" delay={0.05} />
              <div className="close-who">
                <div className="faces">
                  {studio.people.map((p) => (
                    <Picture key={p.name} src={p.img} bg={p.bg} size={48} halftone />
                  ))}
                </div>
                <T as="p" text={contact.small} className="small" delay={0.2} />
              </div>
            </div>
            <ContactCard />
          </section>
        </div>
        </div>
      </div>
    </Shell>
  );
}
