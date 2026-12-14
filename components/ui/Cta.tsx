"use client";
// The button from kuix-wf2: a label pill and an icon pill drawn as one liquid
// shape. Both pills sit in .cta-shape, which the #kuix-goo filter (in the
// Shell) blurs together and cuts back to a hard edge, so a pinched neck forms
// between them. The label rolls on hover; the glyph turns in its pill. The
// fill is the green of the backdrop's shapes, as a gradient (home.css .cta).
import { useEffect, useRef, type MouseEventHandler, type ReactNode } from "react";

const node = (x: number, y: number, z = 2.2) => <rect x={x - z / 2} y={y - z / 2} width={z} height={z} fill="currentColor" stroke="none" />;
const glyphs: Record<string, ReactNode> = {
  "up-right": <><path d="M5 13 13.5 4.5M7.5 4.5h6v6" />{node(4, 14)}</>,
  right: <><path d="M4.5 9h10.5M11 5l4 4-4 4" />{node(3, 9)}</>,
  grid: <><path d="M3 3h4.5v4.5H3zM10.5 3H15v4.5h-4.5zM3 10.5h4.5V15H3z" /><rect x="10.5" y="10.5" width="4.5" height="4.5" fill="currentColor" /></>,
  copy: <><path d="M6 6h8.5v8.5H6z" /><path d="M3.5 11.5V3.5h8" /></>,
  chat: <><path d="M2.5 3.5h13v8.5H8.5l-3 3v-3h-3z" />{node(6, 7.75, 1.6)}{node(9, 7.75, 1.6)}{node(12, 7.75, 1.6)}</>,
};
export type CtaIcon = keyof typeof glyphs;

export function Cta({
  children,
  href,
  onClick,
  type = "button",
  icon,
  soft,
  ghost,
  dark,
  small,
  disabled,
  className,
}: {
  children: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: "button" | "submit";
  /** The icon pill. Only the primary button carries one. */
  icon?: CtaIcon;
  /** Secondary: the grey gradient, no icon. */
  soft?: boolean;
  /** Tertiary: no fill until hover, no icon. */
  ghost?: boolean;
  /** The black primary (design system): ink fill, paper text. */
  dark?: boolean;
  /** The small size: 36px tall. */
  small?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  const cls = `cta${soft ? " cta-soft" : ""}${ghost ? " cta-ghost" : ""}${dark ? " cta-dark" : ""}${small ? " cta-s" : ""}${className ? ` ${className}` : ""}`;
  // The fill runs across the whole button, label and icon pill together, so
  // the gradient does not start over at the icon: both pills paint the same
  // gradient sized to the full width (--cw), each showing its own part.
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !icon) return;
    const set = () => el.style.setProperty("--cw", `${el.offsetWidth}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, [icon]);
  const body = (
    <>
      <span className="cta-shape" aria-hidden>
        <span className="cta-a" />
        {icon && <span className="cta-b" />}
      </span>
      <span className="cta-label">
        <span className="roll">
          <span className="roll-in" data-text={children}>
            {children}
          </span>
        </span>
      </span>
      {icon && (
        <span className="cta-icon" aria-hidden>
          <svg className="cta-glyph" data-icon={icon} width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4">
            {glyphs[icon]}
          </svg>
        </span>
      )}
    </>
  );
  return href ? (
    <a ref={ref as React.RefObject<HTMLAnchorElement>} className={cls} href={href} onClick={onClick}>
      {body}
    </a>
  ) : (
    <button ref={ref as React.RefObject<HTMLButtonElement>} className={cls} type={type} onClick={onClick} disabled={disabled}>
      {body}
    </button>
  );
}

/** The liquid join for every .cta on the page; render once. */
export function GooFilter() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <filter id="kuix-goo" x="-20%" y="-50%" width="140%" height="200%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b" />
        <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" />
      </filter>
      {/* Focus: the same shape, with a 2px ink ring drawn around it 4px out. */}
      <filter id="kuix-goo-focus" x="-30%" y="-80%" width="160%" height="260%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b" />
        <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" result="g" />
        <feMorphology in="g" operator="dilate" radius="4" result="d1" />
        <feMorphology in="g" operator="dilate" radius="6" result="d2" />
        <feComposite in="d2" in2="d1" operator="out" result="ring" />
        <feFlood floodColor="#141510" result="ink" />
        <feComposite in="ink" in2="ring" operator="in" result="inkring" />
        <feMerge>
          <feMergeNode in="inkring" />
          <feMergeNode in="g" />
        </feMerge>
      </filter>
    </svg>
  );
}
