"use client";
// A testimonial told as the iMessage thread behind it. The window looks like
// Messages on an iPhone (contact at the top, grey and blue bubbles with
// tails, the input bar at the foot), and the thread plays out live: typing
// dots first, then each message, then "Read". It starts once `play` turns
// true and calls `onDone` when the last message has landed.
import { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "@/content/home";

export function Chat({
  us,
  them,
  themRole,
  time,
  messages,
  play,
  onDone,
}: {
  us: string;
  usImg?: string;
  usBg?: string;
  them: string;
  themRole: string;
  themBg?: string;
  time: string;
  messages: ChatMessage[];
  play: boolean;
  onDone?: () => void;
}) {
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState<"them" | null>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const body = useRef<HTMLDivElement>(null);

  // Like Messages: the thread starts at the top and follows the newest message.
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: el.scrollHeight, behavior: count === 0 || !smooth ? "auto" : "smooth" });
  }, [count, typing]);

  useEffect(() => {
    if (!play) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(messages.length);
      doneRef.current?.();
      return;
    }
    setCount(0);
    setTyping(null);
    const timers: number[] = [];
    let t = 500;
    messages.forEach((m, i) => {
      // Their replies take a beat to type; ours, as long as the message.
      const pause = m.from === "them" ? 1100 + Math.min(m.text.length * 9, 900) : 700 + Math.min(m.text.length * 10, 900);
      // Only the other side shows typing dots; our messages just go out.
      if (m.from === "them") timers.push(window.setTimeout(() => setTyping("them"), t));
      t += pause;
      timers.push(
        window.setTimeout(() => {
          setTyping(null);
          setCount(i + 1);
        }, t),
      );
      t += 420;
    });
    timers.push(window.setTimeout(() => doneRef.current?.(), t));
    return () => timers.forEach(clearTimeout);
  }, [play, messages]);

  const shown = messages.slice(0, count);
  const lastUs = shown.map((m) => m.from).lastIndexOf("us");
  const read = count === messages.length && messages[messages.length - 1]?.from === "us";

  return (
    <div className="imsg" role="log" aria-label={`Messages between ${us} and ${them}, ${themRole}`}>
      <div className="imsg-head">
        <span className="imsg-back" aria-hidden>
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none"><path d="M8.5 1.5 1.5 8.5l7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <span className="imsg-contact">
          <span className="imsg-avatar" aria-hidden>{them[0]}</span>
          <span className="imsg-name">
            {them}
            <svg width="6" height="10" viewBox="0 0 6 10" fill="none" aria-hidden><path d="m1 1 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </span>
        <span className="imsg-cam" aria-hidden>
          <svg width="22" height="15" viewBox="0 0 22 15" fill="none"><rect x="1" y="1.5" width="13.5" height="12" rx="3" stroke="currentColor" strokeWidth="1.6" /><path d="m14.5 6 6-3.5v10l-6-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
        </span>
      </div>
      <div ref={body} className="imsg-body">
        <span className="imsg-time">
          <b>iMessage</b>
          <br />
          {time}
        </span>
        {shown.map((m, i) => {
          const tail = messages[i + 1]?.from !== m.from || i === count - 1;
          return (
            <div key={i} className="imsg-row" data-from={m.from} data-gap={i > 0 && messages[i - 1].from !== m.from ? "" : undefined}>
              <div className="imsg-msg" data-from={m.from} data-tail={tail ? "" : undefined}>
                {m.text}
              </div>
              {i === lastUs && read && <span className="imsg-status">Read</span>}
            </div>
          );
        })}
        {typing && (
          <div className="imsg-row" data-from={typing} data-gap="">
            <div className="imsg-msg imsg-typing" data-from={typing} data-tail="" aria-label="typing">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
      </div>
      <div className="imsg-foot" aria-hidden>
        <span className="imsg-plus">+</span>
        <span className="imsg-input">
          iMessage
          <svg width="12" height="16" viewBox="0 0 12 16" fill="none"><rect x="3.5" y="1" width="5" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.4" /><path d="M1 7.5a5 5 0 0 0 10 0M6 12.5V15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
        </span>
      </div>
    </div>
  );
}
