"use client";

import { forwardRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { projectsCopy } from "@/lib/content/copy";
import type { Project } from "@/lib/content/types";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { TechLabel } from "@/components/ui/TechLabel";
import { ProjectLinks } from "./ProjectLinks";

interface ProjectCardProps {
  project: Project;
  index: number;
  className?: string;
}

const fade = "transition-colors duration-500";
const categoryLabel = Object.fromEntries(projectsCopy.filters.map((f) => [f.id, f.label]));

// Media card (turns horizontal when wide via container query) or compact text card.
// Hover: a dark "liquid" fill rises, text inverts, the arrow badge turns accent.
export const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(function ProjectCard({ project, index, className }, ref) {
  const reduce = useReducedMotion();
  const cover = project.cover;

  const meta = (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
        <span className={cn("font-mono text-xs text-muted group-hover:text-on-panel/60", fade)}>{String(index + 1).padStart(2, "0")}</span>
        <span className={cn("rounded-full border border-line px-3 py-1 group-hover:border-sweep-line group-hover:text-on-panel", fade)}>
          {categoryLabel[project.category]}
        </span>
        <span className={cn("text-muted group-hover:text-on-panel/60", fade)}>{project.year}</span>
        {project.featured && (
          <span className={cn("flex items-center gap-2 group-hover:text-on-panel", fade)}>
            <span aria-hidden="true" className={cn("size-2 rounded-full bg-accent", fade)} />
            {projectsCopy.featured}
          </span>
        )}
      </div>
      <span
        aria-hidden="true"
        className={cn(
          "grid shrink-0 place-items-center rounded-full border-[1.5px] border-fg transition-[background-color,border-color,color,rotate] duration-500 ease-snap group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent",
          cover ? "size-12" : "size-10",
        )}
      >
        <Icon name="arrowUpRight" className="size-4" />
      </span>
    </div>
  );

  const body = (
    <>
      <h3 className={cn(cover ? "text-h3 mt-6" : "mt-5 text-2xl font-bold tracking-tight", "max-w-[22ch] group-hover:text-on-panel", fade)}>
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`${projectsCopy.caseStudy}: ${project.title}`}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none after:focus-visible:rounded-card after:focus-visible:outline-2 after:focus-visible:-outline-offset-4 after:focus-visible:outline-fg"
        >
          {project.title}
        </Link>
      </h3>
      {project.subtitle && <p className={cn("mt-1 font-serif text-xl italic text-accent-ink group-hover:text-on-panel/80", fade)}>{project.subtitle}</p>}
      <p className={cn("mt-3 max-w-[52ch] text-muted group-hover:text-on-panel/70", fade)}>{project.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.slice(0, cover ? 5 : 4).map((t) => (
          <li key={t} className={cn("inline-flex items-center rounded-full bg-fog px-3 py-1.5 text-[0.8125rem] group-hover:bg-sweep-line group-hover:text-on-panel", fade)}>
            <TechLabel name={t} />
          </li>
        ))}
      </ul>
      <ProjectLinks project={project} className="mt-6" />
    </>
  );

  return (
    <motion.article
      ref={ref}
      layout={!reduce}
      initial={{ opacity: 0, y: reduce ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.8, ease: ease.snap, delay: (index % 3) * 0.08 }}
      className={cn(
        "@container group relative isolate overflow-hidden rounded-card border border-line bg-surface",
        "transition-[border-color,translate] duration-500 ease-snap hover:-translate-y-1.5 hover:border-fg/60",
        cover ? "p-5 md:p-6" : "flex flex-col p-6 md:p-7",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 translate-y-full rounded-t-[45%] bg-sweep transition-[translate,border-radius] duration-700 ease-snap group-hover:translate-y-0 group-hover:rounded-none"
      />
      {cover ? (
        <div className="grid gap-6 @4xl:grid-cols-12 @4xl:items-center @4xl:gap-10">
          <div className={cn("relative aspect-[2.15/1] overflow-hidden rounded-panel border border-line bg-fog group-hover:border-sweep-line @4xl:order-2 @4xl:col-span-7", fade)}>
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-snap group-hover:scale-[1.03]"
            />
          </div>
          <div className="px-1 pb-1 @4xl:col-span-5 @4xl:px-4">
            {meta}
            {body}
          </div>
        </div>
      ) : (
        <>
          {meta}
          {body}
        </>
      )}
    </motion.article>
  );
});
