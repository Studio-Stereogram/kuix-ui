"use client";
// A testimonial told as the message thread behind it: bubbles (16px radius)
// that pop in one after the other once the thread is on screen.
import { useRef } from "react";
import type { ChatMessage } from "@/content/home";
import { Picture } from "../media/Picture";
import { Rv, useSeen } from "../motion/reveal";

export function Chat({
  us,
  usImg,
  usBg,
  them,
  themRole,
  themBg,
  time,
  messages,
  delay = 0,
}: {
  us: string;
  usImg: string;
  usBg: string;
  them: string;
  themRole: string;
  themBg: string;
  time: string;
  messages: ChatMessage[];
  delay?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const seen = useSeen(root);
  return (
    <Rv className="panel chat" delay={delay}>
      <div className="rows-head chat-head">
        <span className="faces">
          <Picture src={usImg} bg={usBg} size={24} play={seen} />
          <Picture bg={themBg} size={24} play={seen}>
            <span className="av-text" style={{ fontSize: 10 }}>
              {them[0]}
            </span>
          </Picture>
        </span>
        <span className="body-s">
          <b>{us}</b> and <b>{them}</b>
        </span>
        <span className="meta chat-role">{themRole}</span>
      </div>
      <div ref={root} className="chat-body">
        <span className="meta chat-time">{time}</span>
        {messages.map((m, i) => (
          <Rv key={i} kind="pop" className={`bubble bubble-${m.from}`} play={seen} delay={0.2 + i * 0.35}>
            {m.text}
          </Rv>
        ))}
      </div>
    </Rv>
  );
}
