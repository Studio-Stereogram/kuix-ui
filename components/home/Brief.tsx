"use client";
// The brief, in three steps: who you are, what you need, and a few more
// things. Choices are tabs (pills that fill in ink when chosen), fields are
// the language's hairline boxes. It doesn't send anywhere yet (DRAFT).
import { useEffect, useRef, useState, type FormEvent } from "react";
import { brief } from "@/content/home";
import { Rv, T } from "../motion/reveal";

export type Contact = Record<string, string>;

/** contact and setContact: the first step's fields, shared with the card
 *  the brief opens from (ContactCard), so what was typed there carries on. */
export function Brief({ contact, setContact }: { contact: Contact; setContact: (c: Contact) => void }) {
  const [step, setStep] = useState(0);
  const [services, setServices] = useState<string[]>([]);
  const [engagement, setEngagement] = useState("");
  const [heard, setHeard] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  // The prepared email, once the last step is done: kept on the page so the
  // brief can be copied or opened again if no email app took it.
  const [sent, setSent] = useState<{ text: string; href: string } | null>(null);
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  const done_ = useRef<HTMLTextAreaElement>(null);
  // Counts brief changes so a late clipboard result cannot label another brief.
  const copyRound = useRef(0);
  const [error, setError] = useState("");

  // The form only works once React has its submit handler: until then the
  // button stays disabled, so nothing can be posted from the static HTML.
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);

  // Keyboard users land on the new step's first control, not below it.
  const body = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (sent) return done_.current?.focus();
    body.current?.querySelector<HTMLElement>(":scope > :not([hidden]) :is(input, select, textarea, button)")?.focus();
  }, [step, sent]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const next = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 1 && services.length === 0) return setError(brief.services.hint);
    setError("");
    if (step < brief.steps.length - 1) return setStep(step + 1);
    // No backend yet: hand the brief to the visitor's email app, addressed to
    // the studio, so nothing they typed is lost.
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const lines = [
      ...brief.contact.map((c) => `${c.label}: ${v(c.name)}`),
      `${brief.services.title}: ${services.join(", ")}`,
      `${brief.engagement.title}: ${engagement}`,
      `${brief.budget.label}: ${v("budget")}`,
      `${brief.deadline.label}: ${v("deadline")}`,
      `${brief.heard.title}: ${heard.join(", ")}`,
      "",
      notes,
    ];
    const subject = `Project brief${v("company") ? ` from ${v("company")}` : ""}`;
    const text = lines.join("\n");
    const href = `mailto:${brief.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    copyRound.current += 1;
    setCopied("");
    setSent({ text, href });
    window.location.href = href;
  };

  // The form stays mounted under it, so "Edit the brief" keeps what was typed.
  const done = sent && (
      <div>
        <div className="brief-body brief-stack">
          <T as="p" text={brief.sent} className="body" />
          {copied === "fail" && (
            <p className="body-s" role="alert">
              Copying didn’t work here. Select the text below and copy it yourself.
            </p>
          )}
          <textarea ref={done_} className="field" readOnly rows={8} value={sent.text} aria-label="Your brief" onFocus={(e) => e.currentTarget.select()} />
        </div>
        <div className="brief-foot">
          <button type="button" className="btn btn-line" onClick={() => (copyRound.current += 1, setCopied(""), setSent(null))}>
            Edit the brief
          </button>
          <div className="row">
            <button
              type="button"
              className="btn btn-line"
              onClick={() => {
                const round = copyRound.current;
                const write = navigator.clipboard?.writeText(`${brief.to}\n\n${sent.text}`);
                if (!write) return setCopied("fail");
                write.then(
                  () => round === copyRound.current && setCopied("ok"),
                  () => round === copyRound.current && setCopied("fail"),
                );
              }}
            >
              {copied === "ok" ? "Copied" : "Copy the brief"}
            </button>
            <a className="btn" href={sent.href}>
              Open the email again
            </a>
          </div>
        </div>
      </div>
  );

  return (
    <Rv as="div" className="panel brief" play>
      {done}
      <form onSubmit={next} method="post" hidden={!!sent}>
        <div className="rows-head brief-head">
          <div className="tabs" role="group" aria-label="Steps">
            {brief.steps.map((s, i) => (
              <button key={s} type="button" className="tab" aria-pressed={step === i} disabled={i > step} onClick={() => i <= step && setStep(i)}>
                <span style={{ marginLeft: 0, marginRight: 4 }}>{i + 1}</span>
                {s}
              </button>
            ))}
          </div>
          <span className="meta">{brief.note}</span>
        </div>

        <div ref={body} className="brief-body">
          {/* Step 1: about you. Fields stay mounted so nothing typed is lost. */}
          <div className="brief-grid" hidden={step !== 0}>
            {brief.contact.map((f) => (
              <label key={f.name} className="brief-field">
                <span className="caption">
                  {f.label}
                  {f.required && " *"}
                </span>
                <input
                  className="field"
                  name={f.name}
                  type={f.type}
                  autoComplete={f.auto}
                  required={step === 0 && f.required}
                  value={contact[f.name] ?? ""}
                  onChange={(e) => setContact({ ...contact, [f.name]: e.target.value })}
                />
              </label>
            ))}
          </div>

          {/* Step 2: your project */}
          <div className="brief-stack" hidden={step !== 1}>
            <fieldset className="brief-set">
              <legend className="caption">{brief.services.title} *</legend>
              <div className="tabs">
                {brief.services.options.map((o) => (
                  <button key={o} type="button" className="tab" aria-pressed={services.includes(o)} onClick={() => toggle(services, setServices, o)}>
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="brief-set">
              <legend className="caption">{brief.engagement.title}</legend>
              <div className="tabs">
                {brief.engagement.options.map((o) => (
                  <button key={o} type="button" className="tab" aria-pressed={engagement === o} onClick={() => setEngagement(o)}>
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="brief-grid">
              <label className="brief-field">
                <span className="caption">{brief.budget.label}</span>
                <select className="field" name="budget" defaultValue="">
                  <option value="" disabled>
                    {brief.budget.placeholder}
                  </option>
                  {brief.budget.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label className="brief-field">
                <span className="caption">{brief.deadline.label}</span>
                <input className="field" name="deadline" placeholder={brief.deadline.placeholder} />
              </label>
            </div>
          </div>

          {/* Step 3: a few more things */}
          <div className="brief-stack" hidden={step !== 2}>
            <fieldset className="brief-set">
              <legend className="caption">{brief.heard.title}</legend>
              <div className="tabs">
                {brief.heard.options.map((o) => (
                  <button key={o} type="button" className="tab" aria-pressed={heard.includes(o)} onClick={() => toggle(heard, setHeard, o)}>
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="brief-field">
              <span className="caption">
                {brief.notes.label} · {notes.length}/{brief.notes.max}
              </span>
              <textarea className="field" name="notes" rows={4} maxLength={brief.notes.max} placeholder={brief.notes.placeholder} value={notes} onChange={(e) => setNotes(e.target.value)} />
            </label>
          </div>
        </div>

        <div className="brief-foot">
          {error ? (
            <span className="field-hint" data-tone="error" role="alert">
              {error}
            </span>
          ) : (
            <span />
          )}
          <div className="row">
            {step > 0 && (
              <button type="button" className="round" aria-label="Back" onClick={() => setStep(step - 1)}>
                <span className="arrow arrow-l" />
              </button>
            )}
            <button type="submit" className="btn" disabled={!live}>
              {step < brief.steps.length - 1 ? "Next" : brief.send}
            </button>
          </div>
        </div>
      </form>
    </Rv>
  );
}
