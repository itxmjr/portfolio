"use client";

import { useState } from "react";
import Image from "next/image";
import { sections, winsCopy } from "@/lib/content/copy";
import type { Achievement, Media } from "@/lib/content/types";
import { cn } from "@/lib/cn";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { BentoTile } from "@/components/ui/BentoTile";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function Visual({ a, onOpen }: { a: Achievement; onOpen: (m: Media) => void }) {
  if (!a.images.length)
    return (
      <div aria-hidden="true" className="relative grid h-full min-h-56 place-items-center overflow-hidden rounded-panel bg-panel text-on-panel">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklab,var(--accent)_32%,transparent),transparent_65%)]" />
        <span className="relative text-center">
          <Icon name="trophy" className="mx-auto size-12 text-accent" />
          <span className="mt-3 block font-serif text-5xl italic">{a.placement}</span>
        </span>
      </div>
    );
  return (
    <div className={cn("grid h-full gap-3", a.images.length > 1 && "grid-cols-2")}>
      {a.images.slice(0, 2).map((img) => (
        <button
          key={img.src}
          type="button"
          onClick={() => onOpen(img)}
          aria-label={`${winsCopy.inspect}: ${img.alt}`}
          className="group/img relative min-h-56 overflow-hidden rounded-panel bg-fog focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
        >
          <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover transition-transform duration-700 ease-snap group-hover/img:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 transition-opacity duration-300 group-hover/img:opacity-100" />
          <span className="absolute bottom-3 left-3 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-fg opacity-0 transition-opacity duration-300 group-hover/img:opacity-100">
            {winsCopy.inspect}
          </span>
        </button>
      ))}
    </div>
  );
}

// Hackathons & awards: placement badge, the story, and photos that open in a lightbox.
export function Achievements({ items }: { items: Achievement[] }) {
  const [photo, setPhoto] = useState<Media | null>(null);
  if (!items.length) return null;
  return (
    <Section id="wins">
      <Container>
        <SectionHeading meta={sections.wins} />
        <div className="grid grid-cols-12 gap-5">
          {items.map((a, i) => {
            // The first card is wide, and so is a last card that would otherwise sit alone in its row.
            const wide = i === 0 || (i === items.length - 1 && (items.length - 1) % 2 === 1);
            return (
              <Reveal key={a.id} delay={(i % 2) * 0.08} className={cn("col-span-12", !wide && "lg:col-span-6")}>
                <BentoTile className="p-4 md:p-5">
                  <article className={cn("grid h-full gap-6", wide && "lg:grid-cols-2 lg:gap-8")}>
                    <div className="flex flex-col p-2 md:p-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-sm font-bold text-on-accent">
                          <Icon name="trophy" className="size-4" />
                          {a.placement}
                        </span>
                        <span className="font-mono text-xs text-muted">{a.date}</span>
                      </div>
                      <p className="mt-6 text-sm font-medium text-muted">{a.event}</p>
                      <h3 className="mt-1 text-h3">{a.title}</h3>
                      <p className="mt-4 leading-relaxed text-muted">{a.description}</p>
                      {a.project && (
                        <p className="mt-4 text-sm">
                          <span className="text-muted">{winsCopy.project}: </span>
                          <span className="font-semibold">{a.project}</span>
                        </p>
                      )}
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                        <ul className="flex flex-wrap gap-1.5">
                          {a.tags.map((t) => (
                            <li key={t} className="rounded-full bg-fog px-2.5 py-1 text-xs">
                              #{t}
                            </li>
                          ))}
                        </ul>
                        {a.url && (
                          <a href={a.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-on-accent">
                            {winsCopy.source}
                            <Icon name="arrowUpRight" className="size-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                    <Visual a={a} onOpen={setPhoto} />
                  </article>
                </BentoTile>
              </Reveal>
            );
          })}
        </div>
      </Container>
      <Modal open={!!photo} onClose={() => setPhoto(null)} label={photo?.alt ?? ""} closeLabel={winsCopy.close}>
        {photo && (
          <div className="relative aspect-[4/3] w-full">
            <Image src={photo.src} alt={photo.alt} fill sizes="94vw" className="rounded-panel object-contain" />
          </div>
        )}
      </Modal>
    </Section>
  );
}
