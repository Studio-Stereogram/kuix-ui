"use client";
// The page chrome and its build-up, as on the feed: the mark morphs alone
// in the middle of the paper while the type loads (at least 1.4s), then the
// top bar drops in, the mark in it folds up layer by layer, and the page
// starts arriving (everything under <Reveal> waits for this moment).
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Mark } from "../brand/Mark";
import { reducedMotion, Reveal } from "../motion/reveal";
import { Cta, GooFilter } from "../ui/Cta";
import { Backdrop } from "../splats/Backdrop";
import { footerRow } from "@/lib/splats/presets";

export type NavLink = { href: string; label: string };

export function Shell({
  children,
  nav = [],
  current,
  cta,
  footer,
}: {
  children: ReactNode;
  /** Page links in the bar (hidden on phones) and the footer. */
  nav?: NavLink[];
  /** href of the current page, marked in the bar. */
  current?: string;
  /** The one call to action in the bar. */
  cta?: { label: string; href?: string; onClick?: () => void };
  /** Footer: what the studio is, and how to reach it. */
  footer?: { line: string; email?: string; address?: string; mapUrl?: string; social?: NavLink[]; full?: { tagline: string; copyright: string } };
}) {
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  // The footer is revealed from under the page: it is pinned behind the page
  // (sticky) only once the page's foot is within a screen of the bottom, so
  // its 3D backdrop is not rendering behind the page the rest of the time.
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const m = mainRef.current;
    const f = document.querySelector<HTMLElement>(".foot-full");
    if (!m || !f) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      f.toggleAttribute("data-pin", m.getBoundingClientRect().bottom < window.innerHeight * 2);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  // The page tone: as in kuix-wf2 the whole page crossfades between its two
  // colours as sections pass, here paper and white. The section under the
  // middle of the screen decides; the bar and the page share the colour.
  useEffect(() => {
    let raf = 0;
    const html = document.documentElement;
    const probe = (y: number) => {
      const el = bar.current;
      const hit = document.elementsFromPoint(window.innerWidth / 2, y).find((n) => (!el || (n !== el && !el.contains(n))) && (n as HTMLElement).closest("[data-bg]"));
      return (hit as HTMLElement | undefined)?.closest<HTMLElement>("[data-bg]")?.dataset.bg ?? "paper";
    };
    const check = () => {
      raf = 0;
      // The closing always turns the page white once its top passes 60% of
      // the screen, and keeps it white down through the footer, on every page.
      const close = document.getElementById("contact");
      const past = close ? close.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
      html.dataset.tone = past ? "white" : probe(window.innerHeight * 0.5);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
      delete html.dataset.tone;
    };
  }, []);
  // The phone menu: Esc closes it and hands focus back; the page under it stays put.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        menuBtn.current?.focus();
      }
    };
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);
  useEffect(() => {
    let alive = true;
    const wait = new Promise((r) => setTimeout(r, reducedMotion() ? 0 : 1400));
    Promise.all([wait, document.fonts?.ready]).then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <Reveal ready={ready}>
      <div className="page" data-ready={ready || undefined}>
        <div className="boot" aria-hidden>
          <Mark size={48} morph period={2.4} hold={0.1} />
        </div>

        <GooFilter />
        {/* The bar (design system grid): logo and wordmark on the left, the
            page links in the middle, the primary button (no icon) on the
            right. On phones: logo and wordmark, and a 44px menu button; the
            links and the button move into the menu. */}
        <header ref={bar} className="bar bar-3" data-menu={menu || undefined}>
          {/* As on kuix-wf2: the logo and the links share one frosted pill
              on the left; the button sits apart on the right. */}
          <div className="bar-pill">
            <a href="/" className="bar-mark bar-start" aria-label="KUIX, home">
              <Mark size={26} label="KUIX" />
            </a>
            {nav.length > 0 && (
              <nav className="bar-nav" aria-label="Pages">
                {nav.map((l) => (
                  <a key={l.href} href={l.href} aria-current={l.href === current ? "page" : undefined}>
                    {l.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
          <div className="bar-end-cta">
            {cta &&
              (cta.href ? <Cta href={cta.href} icon="chat">{cta.label}</Cta> : <Cta onClick={cta.onClick} icon="chat">{cta.label}</Cta>)}
          </div>
          <button ref={menuBtn} type="button" className="bar-menu-btn" aria-expanded={menu} aria-controls="bar-menu" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}>
            <span aria-hidden />
            <span aria-hidden />
          </button>
        </header>
        <div id="bar-menu" className="bar-menu" hidden={!menu} onClick={(e) => (e.target as HTMLElement).closest("a") && setMenu(false)}>
          <nav aria-label="Pages">
            {nav.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="bar-menu-foot">
            {(footer?.email || footer?.address) && (
              <span className="meta">{[footer?.email, footer?.address?.split(",")[0]].filter(Boolean).join(" · ")}</span>
            )}
            {cta && (cta.href ? <Cta href={cta.href} className="cta-block">{cta.label}</Cta> : <Cta onClick={cta.onClick} className="cta-block">{cta.label}</Cta>)}
          </div>
        </div>

        <main ref={mainRef} style={{ position: "relative" }}>{children}</main>

        {footer?.full ? <FullFooter nav={nav} footer={footer} full={footer.full} /> : (
        <footer className="foot">
          <span className="foot-brand">
            <Mark size={16} finish="flat" /> KUIX · {footer?.line ?? "Design and development studio"}
          </span>
          {footer?.email && <span style={{ userSelect: "all" }}>{footer.email}</span>}
          {footer?.address &&
            (footer.mapUrl ? (
              <a href={footer.mapUrl} target="_blank" rel="noreferrer">
                {footer.address}
              </a>
            ) : (
              <span>{footer.address}</span>
            ))}
          {footer?.social && footer.social.length > 0 && (
            <nav aria-label="Social">
              {footer.social.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav>
          )}
          {nav.length > 0 && (
            <nav aria-label="Pages">
              {nav.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav>
          )}
        </footer>
        )}
      </div>
    </Reveal>
  );
}

type FooterProps = NonNullable<Parameters<typeof Shell>[0]["footer"]>;

// The full-screen footer: the mark and a line about the studio, the
// sitemap, social links and studio details along the top, and the 3D forms
// in a row along the foot of the screen, bleeding off its bottom edge, with
// the small print laid over them in two frosted pills.
function FullFooter({ nav, footer, full }: { nav: NavLink[]; footer: FooterProps; full: { tagline: string; copyright: string } }) {
  return (
    <footer className="foot-full">
      <div className="foot-top">
        <div className="foot-about">
          <a href="#" className="bar-mark" aria-label="KUIX, back to top">
            <Mark size={28} />
            <span className="bar-word" aria-hidden>KUIX</span>
          </a>
          <p className="body-s">{full.tagline}</p>
        </div>
        {nav.length > 0 && (
          <nav className="foot-col foot-sitemap" aria-label="Sitemap">
            <span className="meta">Sitemap</span>
            {nav.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        )}
        {footer.social && footer.social.length > 0 && (
          <nav className="foot-col foot-social" aria-label="Social">
            <span className="meta">Social</span>
            {footer.social.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        )}
        <div className="foot-col foot-studio">
          <span className="meta">Studio</span>
          {footer.address &&
            (footer.mapUrl ? (
              <a href={footer.mapUrl} target="_blank" rel="noreferrer">
                {footer.address}
              </a>
            ) : (
              <span>{footer.address}</span>
            ))}
          {footer.email && <a href={`mailto:${footer.email}`}>{footer.email}</a>}
        </div>
      </div>
      <div className="foot-forms">
        <Backdrop scene={footerRow} height="100%" />
      </div>
      <div className="foot-bottom">
        <span className="foot-chip">{full.copyright}</span>
        <a className="foot-chip" href="#">
          Back to top
        </a>
      </div>
    </footer>
  );
}
