"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { aboutCopy } from "@/lib/content/copy";
import type { RadarAxis, SkillGroup } from "@/lib/content/types";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { BentoTile } from "@/components/ui/BentoTile";
import { TechLabel } from "@/components/ui/TechLabel";
import { Radar } from "./Radar";

// Skill groups as tabs; each pill carries its level, and hovering one lights its axis on the radar.
export function Toolkit({ groups, axes }: { groups: SkillGroup[]; axes: RadarAxis[] }) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(groups[0]?.id);
  const [hover, setHover] = useState<string | null>(null);
  const group = groups.find((g) => g.id === tab) ?? groups[0];
  if (!group) return null;

  return (
    <BentoTile className="md:p-10">
      <div className="grid grid-cols-12 gap-x-8 gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <p className="text-eyebrow text-accent-ink">{aboutCopy.toolkit.kicker}</p>
          <h3 className="mt-4 text-h3">{aboutCopy.toolkit.title}</h3>
          <p className="mt-2 text-sm text-muted">{aboutCopy.toolkit.hint}</p>

          <div role="tablist" aria-label={aboutCopy.toolkit.kicker} className="mt-8 inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-bg/60 p-1 [scrollbar-width:none]">
            {groups.map((g) => (
              <button
                key={g.id}
                role="tab"
                type="button"
                aria-selected={g.id === group.id}
                onClick={() => setTab(g.id)}
                className="relative shrink-0 rounded-full px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-fg"
              >
                {g.id === group.id && <motion.span layoutId="toolkit-tab" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className={cn("relative transition-colors", g.id === group.id ? "text-bg" : "text-muted hover:text-fg")}>{g.label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.ul
              key={group.id}
              role="tabpanel"
              className="mt-6 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: reduce ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -6 }}
              transition={{ duration: 0.35, ease: ease.snap }}
            >
              {group.skills.map((s) => (
                <li key={s.name}>
                  <button
                    type="button"
                    onMouseEnter={() => setHover(s.axis)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(s.axis)}
                    onBlur={() => setHover(null)}
                    className={cn(
                      "group/skill relative overflow-hidden rounded-full border px-3.5 pb-2.5 pt-2 text-sm transition-[background-color,color,border-color,translate] duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg",
                      hover === s.axis ? "border-accent" : "border-line bg-surface",
                      "hover:border-fg hover:bg-fg hover:text-bg",
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <TechLabel name={s.name} />
                      <span className="font-mono text-[10px] opacity-60">{s.level}</span>
                    </span>
                    <span aria-hidden="true" className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-line">
                      <span className="block h-full rounded-full bg-accent" style={{ width: `${s.level}%` }} />
                    </span>
                  </button>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
        <div className="col-span-12 flex items-center justify-center lg:col-span-5">
          <div className="w-full max-w-[26rem] px-6 sm:px-10">
            <Radar axes={axes} highlight={hover} label={aboutCopy.toolkit.radarLabel} />
          </div>
        </div>
      </div>
    </BentoTile>
  );
}
