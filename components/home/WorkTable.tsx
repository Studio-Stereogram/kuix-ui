"use client";
// Selected work, as the table from kuix-wf2: client, platform, sector, status
// and year, one project per row, with the All / Active / Delivered filter on
// top and a link to every case study under it. Rows fade in one after another.
import { useRef, useState } from "react";
import { Rv, T } from "../motion/reveal";
import { Cta } from "../ui/Cta";
import { Title } from "../motion/Title";

type Item = { client: string; title: string; platform: string; sector: string; status: "active" | "done"; year: string };

export function WorkTable({ label, title, text, cta, status, items }: { label: string; title: string; text: string; cta: string; status: { active: string; done: string }; items: Item[] }) {
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");
  const shown = items.filter((w) => filter === "all" || w.status === filter);
  const count = (s: "active" | "done") => items.filter((w) => w.status === s).length;
  // A label that follows the pointer over the rows: "View the project".
  const tag = useRef<HTMLSpanElement>(null);
  const follow = (e: React.PointerEvent<HTMLDivElement>) => {
    const t = tag.current;
    if (!t || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const onRow = (e.target as HTMLElement).closest(".wt-row:not(.wt-head)");
    t.style.transform = `translate3d(${e.clientX - box.left}px, ${e.clientY - box.top}px, 0)`;
    t.toggleAttribute("data-on", !!onRow);
  };

  return (
    <section className="worktable" id="work" data-bg="paper">
      <div className="wrap">
        <div className="split-head">
          <div className="split-head-title">
            <T text={label} className="eyebrow" />
            <Title text={title} />
          </div>
          <T as="p" text={text} className="body" delay={0.15} />
        </div>
        <Rv kind="pop" className="tabs" role="group" aria-label="Filter projects" delay={0.2}>
          {(["all", "active", "done"] as const).map((f) => (
            <button key={f} type="button" className="tab" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f === "all" ? "All" : status[f]}
              <span>{f === "all" ? items.length : count(f)}</span>
            </button>
          ))}
        </Rv>
        <div className="wt" role="table" aria-label="Projects" onPointerMove={follow} onPointerLeave={() => tag.current?.removeAttribute("data-on")}>
          <span ref={tag} className="wt-follow" aria-hidden>
            <span>View the project</span>
          </span>
          <div className="wt-row wt-head meta" role="row">
            <span role="columnheader">Client</span>
            <span role="columnheader">Platform</span>
            <span role="columnheader">Sector</span>
            <span role="columnheader">Status</span>
            <span role="columnheader" className="wt-year">
              Year
            </span>
          </div>
          {shown.map((w, n) => (
            <Rv key={`${filter}-${w.client}`} kind="pop" className="wt-row" role="row" delay={n * 0.05}>
              <span role="cell" className="wt-client">
                {w.client}
              </span>
              <span role="cell">{w.platform}</span>
              <span role="cell">{w.sector}</span>
              <span role="cell">
                <span className="wt-status" data-status={w.status}>
                  {status[w.status]}
                </span>
              </span>
              <span role="cell" className="wt-year">
                {w.year}
              </span>
            </Rv>
          ))}
        </div>
        <div className="wt-foot">
          <Cta href="#contact" soft>
            {cta}
          </Cta>
        </div>
      </div>
    </section>
  );
}
