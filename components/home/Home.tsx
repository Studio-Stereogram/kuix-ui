"use client";
// The homepage: the kuix-wf site's sections (hero, method,
// services, work, industries, studio, testimonials, contact) set in the KUIX
// visual language. One backdrop (the opening), sections on hairlines, panels
// on an 8px grid, and a centred close with the brief.
import { useEffect, useState } from "react";
import { contact, culture, footer, hero, impact, industries, method, nav, services, studio, trust, voices, work } from "@/content/home";
import { Picture } from "../media/Picture";
import { Counter, Rv, T, vars } from "../motion/reveal";
import { Shell } from "../shell/Shell";
import { Backdrop } from "../splats/Backdrop";
import { ContactCard } from "./ContactCard";
import { HeroPrompt } from "./HeroPrompt";
import { Chat } from "./Chat";
import { Marquee } from "./Marquee";
import { MethodWave } from "./MethodWave";
import { ServicesArc } from "./ServicesArc";
import { WorkTable } from "./WorkTable";
import { IndustryRail } from "./IndustryRail";
import { CultureCollage } from "./CultureCollage";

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

// The section head from kuix-wf2: the label and the title on the left, a
// short line of copy on the right.
function Head({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <div className="split-head">
      <div className="split-head-title">
        <T text={label} className="eyebrow" />
        <T as="h2" text={title} className="display display-s" delay={0.05} />
      </div>
      {text && <T as="p" text={text} className="body" delay={0.15} />}
    </div>
  );
}

// Section numbers as on kuix-wf2, counted without its second section.
const num = (n: number, label: string) => `(${String(n).padStart(2, "0")}) ${label}`;

export function Home() {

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
          <HeroPrompt lead={hero.prompt.lead} line={hero.prompt.line} prompt={hero.prompt.text} more={hero.more} />
        </Rv>
        <Rv kind="pop" className="hero-leads" delay={1.1}>
          <span className="hero-leads-faces">
            {studio.people.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.name} src={p.img} alt="" width={48} height={48} />
            ))}
          </span>
          <span className="hero-leads-text">
            <span className="title">{hero.leads.title}</span>
            <span className="body-s">{studio.people.map((p) => p.name).join(", ")}</span>
          </span>
        </Rv>
      </section>

      {/* The foot of the opening: who we've built for, their logos drifting by */}
      <div className="hero-foot">
        <Marquee names={trust.partners} />
      </div>
      </div>

      {/* 02 How we work: the wave, drawn once as it comes on screen */}
      <MethodWave label={num(2, method.label)} title={method.title} text={method.text} steps={method.steps} />

      {/* 03 Services: the heading on the left, the four stages along an arc */}
      <ServicesArc label={num(3, services.label)} title={services.title} text={services.text} cta={services.cta} items={services.items} />

      {/* 04 Selected work: the project table */}
      <WorkTable label={num(4, work.label)} title={work.title} text={work.text} cta={work.cta} status={work.status} items={work.items} />

      {/* 05 Industries: the card row, scrolled sideways by hand */}
      <IndustryRail label={num(5, industries.label)} title={industries.title} text={industries.text} items={industries.items} />

      {/* 06 Culture: pictures around a short statement */}
      <CultureCollage label={num(6, culture.label)} title={culture.title} text={culture.text} cta={culture.cta} people={studio.people} moments={studio.moments} />

      {/* What clients say: the threads behind two testimonials */}
      <div className="band" data-bg="paper" id="voices"><div className="voices-box">
        <div className="wrap">
          <section className="section screen">
            <Head label={num(7, voices.label)} title={voices.title} text={voices.text} />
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
              <T text={num(8, contact.label)} className="eyebrow" />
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
