"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { useTheme } from "next-themes";
import { contactCopy } from "@/lib/content/copy";

// Cal.com booking page, mounted only when the section is near the viewport.
export function CalEmbed({ url }: { url: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const src = `${url}${url.includes("?") ? "&" : "?"}embed=true&layout=month_view&theme=${theme}`;

  return (
    <div ref={ref} className="relative h-[640px] overflow-hidden rounded-panel bg-bg">
      {!near && <p className="grid h-full place-items-center text-sm text-muted">{contactCopy.loading}</p>}
      {near && <iframe key={theme} src={src} title={contactCopy.calTitle} loading="lazy" className="size-full border-0" />}
    </div>
  );
}
