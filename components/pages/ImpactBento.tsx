"use client";
// The impact bento: the homepage's, with a ruby highlight number in place of
// the message window, and three numbers in green, blue and orange beside it.
import type { Impact } from "@/content/pages";
import { Rv, T, vars } from "../motion/reveal";
import { Head } from "./Head";

const tints = ["var(--green-300)", "var(--blue-300)", "var(--orange-300)"];

export function ImpactBento({ impact, bg = "paper", simple }: { impact: Impact; bg?: "paper" | "white"; simple?: boolean }) {
  return (
    <div className="band sub-band" data-bg={bg}>
      <div className="wrap">
        <section className="section">
          <Head label={impact.label} title={impact.title} text={impact.text} />
          <div className={simple ? "bento bento-row" : "bento"}>
            <Rv className="bento-card bento-stat bento-hl" style={vars({ "--bg": "var(--ruby-300)" })}>
              <span className="meta bento-note">{impact.highlight.note}</span>
              <div className="bento-stat-body">
                <span className={simple ? "big" : "hl-num"}>{impact.highlight.value}</span>
                <T as="p" text={impact.highlight.text} className="body hl-text" delay={0.2} />
              </div>
            </Rv>
            {impact.stats.map((m, n) => (
              <Rv key={m.text} className={`bento-card bento-stat${n === 0 && !simple ? " bento-wide" : ""}`} style={vars({ "--bg": tints[n % tints.length] })} delay={0.07 + n * 0.07}>
                <span className="meta bento-note">{m.note}</span>
                <div className="bento-stat-body">
                  <span className="big">{m.value}</span>
                  <T as="p" text={m.text} className="body" delay={0.2 + n * 0.07} />
                </div>
              </Rv>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
