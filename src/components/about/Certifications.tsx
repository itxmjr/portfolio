"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { aboutCopy } from "@/lib/content/copy";
import type { Certification } from "@/lib/content/types";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { BentoTile } from "@/components/ui/BentoTile";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { TechLabel } from "@/components/ui/TechLabel";

const c = aboutCopy.certs;
type FilterId = (typeof c.filters)[number]["id"];

export function Certifications({ items }: { items: Certification[] }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<FilterId>("all");
  const [open, setOpen] = useState<Certification | null>(null);
  if (!items.length) return null;
  const shown = items.filter((i) => filter === "all" || i.category === filter);
  const filters = c.filters.filter((f) => f.id === "all" || items.some((i) => i.category === f.id));

  return (
    <BentoTile className="md:p-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-eyebrow text-accent-ink">{c.kicker}</p>
          <h3 className="mt-4 text-h3">{c.title}</h3>
          <p className="mt-2 text-sm text-muted">{c.hint}</p>
        </div>
        {filters.length > 2 && (
          <div role="group" aria-label={c.title} className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-bg/60 p-1 [scrollbar-width:none]">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className="relative shrink-0 rounded-full px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-fg"
              >
                {filter === f.id && <motion.span layoutId="cert-filter" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className={cn("relative transition-colors", filter === f.id ? "text-bg" : "text-muted hover:text-fg")}>{f.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <motion.ul layout={!reduce} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((cert) => (
            <motion.li
              key={cert.id}
              layout={!reduce}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: ease.snap }}
              className="flex flex-col rounded-panel border border-line bg-surface p-4 transition-colors hover:border-fg/40"
            >
              <div className="flex items-center justify-between gap-3 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-fog px-2.5 py-1">
                  <Icon name="award" className="size-3.5 text-accent-ink" />
                  {cert.issuer}
                </span>
                <span className="text-muted">{cert.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(cert)}
                disabled={!cert.image}
                className="group/img relative mt-4 aspect-[16/11] overflow-hidden rounded-control bg-fog focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg disabled:cursor-default"
                aria-label={`${c.inspect}: ${cert.title}`}
              >
                {cert.image ? (
                  <>
                    <Image src={cert.image.src} alt={cert.image.alt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="object-cover object-top transition-transform duration-700 ease-snap group-hover/img:scale-105" />
                    <span className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition-[opacity,background-color] duration-300 group-hover/img:bg-black/40 group-hover/img:opacity-100">
                      <span className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-fg">{c.inspect}</span>
                    </span>
                  </>
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--accent)_30%,transparent),transparent_60%)]">
                    <Icon name="award" className="size-10 text-accent-ink" />
                  </span>
                )}
              </button>
              <h4 className="mt-4 text-lg font-bold leading-snug tracking-tight">{cert.title}</h4>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{cert.detail}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {cert.skills.map((s) => (
                  <li key={s} className="rounded-full bg-fog px-2.5 py-1 text-xs">
                    <TechLabel name={s} />
                  </li>
                ))}
              </ul>
              {cert.credentialUrl && (
                <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline">
                  {c.verify}
                  <Icon name="arrowUpRight" className="size-3.5" />
                </a>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Modal open={!!open} onClose={() => setOpen(null)} label={open?.title ?? c.title} closeLabel={c.close}>
        {open && (
          <div>
            <div className="pr-14">
              <p className="text-sm text-muted">
                {open.issuer} · {open.date}
              </p>
              <h4 className="mt-1 text-2xl font-bold tracking-tight">{open.title}</h4>
            </div>
            {open.image && (
              <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-panel bg-fog">
                <Image src={open.image.src} alt={open.image.alt} fill sizes="90vw" className="object-contain" />
              </div>
            )}
            {open.credentialUrl && (
              <a href={open.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-semibold text-bg hover:bg-accent hover:text-on-accent">
                {c.verify}
                <Icon name="arrowUpRight" className="size-4" />
              </a>
            )}
          </div>
        )}
      </Modal>
    </BentoTile>
  );
}
