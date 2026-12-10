"use client";
// The hero field: one line that writes itself in, the way a model streams an
// answer, a few words at a time with a caret. "Copy prompt" puts the full
// prompt about KUIX on the clipboard; ".md" downloads it; "See the work" jumps
// to the cases. Reduced motion
// shows the line whole.
import { useEffect, useRef, useState } from "react";
import { reducedMotion, useSeen } from "../motion/reveal";
import { Cta } from "../ui/Cta";

export function HeroPrompt({ lead, line, prompt, more }: { lead: string; line: string; prompt: string; more: string }) {
  const root = useRef<HTMLDivElement>(null);
  const seen = useSeen(root);
  const full = `${lead} ${line}`;
  const [shown, setShown] = useState(0);
  const [copied, setCopied] = useState(false);
  const done = shown >= full.length;

  useEffect(() => {
    if (!seen) return;
    if (reducedMotion()) {
      setShown(full.length);
      return;
    }
    let at = 0;
    let t = window.setTimeout(function step() {
      const words = 1 + Math.floor(Math.random() * 2);
      for (let w = 0; w < words && at < full.length; w++) {
        const next = full.indexOf(" ", at + 1);
        at = next < 0 ? full.length : next;
      }
      setShown(at);
      if (at < full.length) t = window.setTimeout(step, 50 + Math.random() * 90);
    }, 900);
    return () => window.clearTimeout(t);
  }, [seen, full]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard refused; the .md download still works */
    }
  };
  const md = () => {
    const blob = new Blob([`# Ask about KUIX\n\n${prompt}\n`], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "kuix-prompt.md";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const typed = full.slice(0, shown);
  const leadPart = typed.slice(0, lead.length);
  const rest = typed.slice(lead.length);
  return (
    <div ref={root} className="prompt">
      <p className="prompt-text body">
        <span className="sr-only">{full}</span>
        <span aria-hidden>
          <b>{leadPart}</b>
          {rest}
          {!done && <span className="prompt-caret" />}
        </span>
      </p>
      <div className="prompt-foot">
        <Cta onClick={copy}>{copied ? "Copied" : "Copy prompt"}</Cta>
        <Cta href="#work" soft>{more}</Cta>
        <Cta ghost onClick={md}>.md</Cta>
      </div>
    </div>
  );
}
