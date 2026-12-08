"use client";
// The page chrome and its build-up, as on the feed: the mark morphs alone
// in the middle of the paper while the type loads (at least 1.4s), then the
// top bar drops in, the mark in it folds up layer by layer, and the page
// starts arriving (everything under <Reveal> waits for this moment).
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Mark } from "../brand/Mark";
import { reducedMotion, Reveal, useSeen } from "../motion/reveal";
import { Cta, GooFilter } from "../ui/Cta";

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
        {/* The bar: the contact button on the left, the page links in the
            middle, the morphing mark on the right. */}
        <header className="bar bar-3">
          <div className="bar-start">
            {cta &&
              (cta.href ? (
                <Cta small icon="chat" href={cta.href}>
                  {cta.label}
                </Cta>
              ) : (
                <Cta small icon="chat" onClick={cta.onClick}>
                  {cta.label}
                </Cta>
              ))}
          </div>
          {nav.length > 0 && (
            <nav className="bar-nav" aria-label="Pages">
              {nav.map((l) => (
                <a key={l.href} href={l.href} aria-current={l.href === current ? "page" : undefined}>
                  {l.label}
                </a>
              ))}
            </nav>
          )}
          <a href="/" className="bar-mark bar-end-mark" aria-label="KUIX, home">
            <Mark size={28} morph period={8} label="KUIX" />
          </a>
        </header>

        <main style={{ position: "relative" }}>{children}</main>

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

// The full-screen footer from kuix-wf2, in ink: the mark and a line about the
// studio, the sitemap, social links and studio details, the name as wide as
// the screen, and the small print. On a screen tall enough to hold it, it
// lies under the page and is uncovered as the last section scrolls away
// (home.css .foot-full); the letters of the name rise in one after another.
function FullFooter({ nav, footer, full }: { nav: NavLink[]; footer: FooterProps; full: { tagline: string; copyright: string } }) {
  const word = useRef<HTMLSpanElement>(null);
  const seen = useSeen(word);
  return (
    <footer className="foot-full">
      <div className="foot-top">
        <div className="foot-about">
          <a href="#" aria-label="KUIX, back to top">
            <Mark size={36} bg="#23261a" ink="#f2f1ec" />
          </a>
          <p className="body-s">{full.tagline}</p>
        </div>
        {nav.length > 0 && (
          <nav className="foot-col" aria-label="Sitemap">
            <span className="meta">Sitemap</span>
            {nav.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        )}
        {footer.social && footer.social.length > 0 && (
          <nav className="foot-col" aria-label="Social">
            <span className="meta">Social</span>
            {footer.social.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        )}
        <div className="foot-col">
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
      <span ref={word} className="foot-word" data-in={seen || undefined} aria-hidden>
        {"KUIX".split("").map((c, i) => (
          <span key={c} style={{ "--i": i } as CSSProperties}>
            <span>{c}</span>
          </span>
        ))}
      </span>
      <div className="foot-bottom">
        <span>{full.copyright}</span>
        <span>KUIX · {footer.line}</span>
        <a href="#">Back to top</a>
      </div>
    </footer>
  );
}
