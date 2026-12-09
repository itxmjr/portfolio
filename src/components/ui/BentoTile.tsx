"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

interface BentoTileProps {
  children: ReactNode;
  className?: string;
  tone?: "glass" | "panel" | "fog";
  active?: boolean;
}

const tones = {
  glass: "border-fg/10 bg-surface/60 hover:border-fg/25 hover:shadow-fg/10",
  fog: "border-fg/10 bg-fog/60 hover:border-fg/25 hover:shadow-fg/10",
  panel: "border-panel-line bg-panel text-on-panel hover:border-accent/40 hover:shadow-black/30",
} as const;

// Glass tile with a pointer-following accent glow, a soft lift and a deeper shadow on hover.
export function BentoTile({ children, className, tone = "glass", active = false }: BentoTileProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const strength = tone === "panel" ? "22%" : "26%";
  const glow = useMotionTemplate`radial-gradient(360px circle at ${x}px ${y}px, color-mix(in oklab, var(--accent) ${strength}, transparent), transparent 70%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <div
      onPointerMove={reduce ? undefined : onMove}
      className={cn(
        "group/tile relative isolate h-full overflow-hidden rounded-card border p-6 backdrop-blur-md sm:p-7 md:p-8",
        "transition-[translate,border-color,box-shadow] duration-500 ease-snap hover:-translate-y-1 hover:shadow-2xl",
        active ? "-translate-y-1 border-fg/30 bg-surface/90 shadow-2xl shadow-fg/10" : tones[tone],
        className,
      )}
    >
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/tile:opacity-100"
          style={{ background: glow }}
        />
      )}
      {children}
    </div>
  );
}
