"use client";

import type { ReactNode } from "react";
import { track } from "@/lib/track";

/** A link that opens one of the landing pages in a new tab, counted in Analytics as landing_open. */
export function OpenLink({ href, site, tier, how, className, label, children }: { href: string; site: string; tier: string; how: "shot" | "button"; className?: string; label?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-cursor="Visit"
      onClick={() => track("landing_open", { site, tier, how })}
      className={className}
    >
      {children}
    </a>
  );
}
