"use client";
// The hero field: a prompt about KUIX that writes itself in, the way a model
// streams an answer, a few words at a time with a caret. Copy it into any AI,
// or take it as a .md file. Reduced motion shows it whole.
import { useEffect, useRef, useState } from "react";
import { reducedMotion, useSeen } from "../motion/reveal";
import { Cta } from "../ui/Cta";

export function HeroPrompt({ question, prompt }: { question: string; prompt: string }) {
  const root = useRef<HTMLDivElement>(null);
  const seen = useSeen(root);
  const [shown, setShown] = useState(0);
  const [copied, setCopied] = useState(false);
  const done = shown >= prompt.length;

  useEffect(() => {
    if (!seen) return;
    if (reducedMotion()) {
      setShown(prompt.length);
      return;
    }
    let at = 0;
    let t = window.setTimeout(function step() {
      // A token is one to three words; the pause between them wanders a little.
      const words = 1 + Math.floor(Math.random() * 3);
      for (let w = 0; w < words && at < prompt.length; w++) {
        const next = prompt.indexOf(" ", at + 1);
        at = next < 0 ? prompt.length : next;
      }
      setShown(at);
      if (at < prompt.length) t = window.setTimeout(step, 45 + Math.random() * 90);
    }, 900);
    return () => window.clearTimeout(t);
  }, [seen, prompt]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* the text stays selectable */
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

  return (
    <div ref={root} className="prompt">
      <p className="prompt-q caption">{question}</p>
      <p className="prompt-text body" aria-live="off">
        <span className="sr-only">{prompt}</span>
        <span aria-hidden>
          {prompt.slice(0, shown)}
          {!done && <span className="prompt-caret" />}
        </span>
      </p>
      <div className="prompt-foot">
        <Cta ghost onClick={md}>.md</Cta>
        <Cta onClick={copy}>{copied ? "Copied" : "Copy prompt"}</Cta>
      </div>
    </div>
  );
}
