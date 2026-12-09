"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projectsCopy } from "@/lib/content/copy";
import type { Project } from "@/lib/content/types";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./ProjectCard";

type FilterId = (typeof projectsCopy.filters)[number]["id"];
const byFeatured = (a: Project, b: Project) => Number(b.featured) - Number(a.featured);

// Featured projects get large media cards (two per row; an odd lead card spans the full width and
// turns horizontal). The rest get compact cards, three per row. Filtering re-flows with layout animation.
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<FilterId>("all");
  const items = projects.filter((p) => active === "all" || p.category === active);
  const media = items.filter((p) => p.cover && p.featured).sort(byFeatured);
  const compact = items.filter((p) => !(p.cover && p.featured));
  const leadFull = media.length % 2 === 1;
  const filters = projectsCopy.filters.filter((f) => f.id === "all" || projects.some((p) => p.category === f.id));

  return (
    <>
      <div className="pointer-events-none sticky top-24 z-20 mb-12">
        <div
          role="group"
          aria-label="Filter projects"
          className="pointer-events-auto inline-flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-line bg-surface/85 p-1 shadow-lg shadow-fg/5 backdrop-blur-md [scrollbar-width:none] sm:gap-1 sm:p-1.5 [&::-webkit-scrollbar]:hidden"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className="relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.8125rem] font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-fg sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {active === f.id && (
                <motion.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <span className={cn("relative transition-colors duration-300", active === f.id ? "text-bg" : "text-muted hover:text-fg")}>{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      {media.length > 0 && (
        <motion.div layout className="flex flex-wrap gap-5">
          <AnimatePresence mode="popLayout">
            {media.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} className={cn("basis-full grow", !(leadFull && i === 0) && "md:basis-[calc(50%-0.625rem)]")} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {compact.length > 0 && (
        <motion.div layout className={cn("flex flex-wrap gap-5", media.length > 0 && "mt-5")}>
          <AnimatePresence mode="popLayout">
            {compact.map((p, i) => (
              <ProjectCard
                key={p.slug}
                project={p}
                index={media.length + i}
                className="basis-full grow md:basis-[calc(50%-0.625rem)] lg:basis-[calc(33.333%-0.834rem)]"
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}
