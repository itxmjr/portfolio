"use client";

import { motion, useReducedMotion } from "motion/react";
import type { RadarAxis } from "@/lib/content/types";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";

const SIZE = 360;
const C = SIZE / 2;
const R = 118;

const point = (i: number, n: number, r: number) => {
  const a = (Math.PI * 2 * i) / n - Math.PI / 2;
  return [C + Math.cos(a) * r, C + Math.sin(a) * r] as const;
};

// v1's skill radar redrawn as themed SVG: rings in the line colour, the shape in the accent,
// and the axis of the hovered skill lit up.
export function Radar({ axes, highlight, label }: { axes: RadarAxis[]; highlight: string | null; label: string }) {
  const reduce = useReducedMotion();
  const n = axes.length;
  if (n < 3) return null;
  const shape = axes.map((a, i) => point(i, n, (R * a.value) / 100).join(",")).join(" ");

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`${label}: ${axes.map((a) => `${a.label} ${a.value}`).join(", ")}`} className="h-auto w-full overflow-visible">
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon key={k} points={axes.map((_, i) => point(i, n, R * k).join(",")).join(" ")} fill="none" stroke="var(--line)" strokeWidth={1} />
      ))}
      {axes.map((a, i) => {
        const [x, y] = point(i, n, R);
        const on = highlight === a.id;
        return <line key={a.id} x1={C} y1={C} x2={x} y2={y} stroke={on ? "var(--accent)" : "var(--line)"} strokeWidth={on ? 2 : 1} className="transition-[stroke] duration-300" />;
      })}
      <motion.polygon
        points={shape}
        fill="color-mix(in oklab, var(--accent) 22%, transparent)"
        stroke="var(--accent)"
        strokeWidth={2}
        strokeLinejoin="round"
        style={{ transformOrigin: `${C}px ${C}px` }}
        initial={{ scale: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.1, ease: ease.snap }}
      />
      {axes.map((a, i) => {
        const [x, y] = point(i, n, (R * a.value) / 100);
        const on = highlight === a.id;
        return <circle key={a.id} cx={x} cy={y} r={on ? 6 : 3.5} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} className="transition-[r] duration-300" />;
      })}
      {axes.map((a, i) => {
        const [x, y] = point(i, n, R + 30);
        const on = highlight === a.id;
        const anchor = Math.abs(x - C) < 8 ? "middle" : x > C ? "start" : "end";
        return (
          <text key={a.id} x={x} y={y} textAnchor={anchor} dominantBaseline="middle" className={cn("text-[11px] transition-[fill] duration-300", on ? "fill-accent-ink font-bold" : "fill-muted font-medium")}>
            <tspan x={x}>{a.label}</tspan>
            <tspan x={x} dy="1.25em" className="font-mono text-[10px]">
              {a.value}
            </tspan>
          </text>
        );
      })}
    </svg>
  );
}
