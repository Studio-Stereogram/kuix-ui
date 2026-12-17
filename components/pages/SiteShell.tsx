"use client";
// The chrome every subpage shares with the homepage: the bar with the site's
// pages, the one call to action, and the full footer.
import type { ReactNode } from "react";
import { contact, footer, hero } from "@/content/home";
import { siteNav } from "@/content/pages";
import { Shell } from "../shell/Shell";

export function SiteShell({ current, children }: { current?: string; children: ReactNode }) {
  return (
    <Shell
      nav={siteNav}
      current={current}
      cta={{ label: hero.cta, href: "#contact" }}
      footer={{ line: "Design and development studio", email: contact.email, address: contact.address, mapUrl: contact.mapUrl, social: contact.social, full: footer }}
    >
      {children}
    </Shell>
  );
}
