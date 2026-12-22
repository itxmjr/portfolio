import Image from "next/image";
import { sections, venturesCopy } from "@/lib/content/copy";
import type { Venture } from "@/lib/content/types";
import { cn } from "@/lib/cn";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { BentoTile } from "@/components/ui/BentoTile";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function VentureTile({ v, lead }: { v: Venture; lead: boolean }) {
  const onPanel = lead;
  return (
    <BentoTile tone={onPanel ? "panel" : "glass"} className="flex flex-col justify-between gap-10 md:p-10">
      <div>
        <div className="flex items-start justify-between gap-6">
          <span className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]", onPanel ? "border-on-panel/20" : "border-fg/15")}>
            <Icon name={v.kind === "company" ? "building" : "rocket"} className="size-3.5 text-accent" />
            {v.kind}
          </span>
          {v.logo ? (
            <Image src={v.logo.src} alt={v.logo.alt} width={56} height={56} className="size-14 rounded-2xl object-contain" />
          ) : (
            <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-accent font-serif text-3xl italic text-on-accent">
              {v.name.charAt(0)}
            </span>
          )}
        </div>
        <h3 className={cn("mt-8 font-sans font-extrabold tracking-[-0.04em]", lead ? "text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9]" : "text-[clamp(2rem,3.4vw,3rem)] leading-[0.95]")}>
          {v.name}
        </h3>
        {v.tagline && <p className={cn("mt-4 font-serif italic", lead ? "text-[clamp(1.5rem,2.4vw,2.25rem)] text-accent" : "text-2xl text-accent-ink")}>{v.tagline}</p>}
        {v.description && <p className={cn("mt-5 max-w-[58ch] leading-relaxed", onPanel ? "text-on-panel/70" : "text-muted")}>{v.description}</p>}
        {v.cofounders.length > 0 && (
          <p className={cn("mt-4 text-sm", onPanel ? "text-on-panel/70" : "text-muted")}>
            {`${venturesCopy.cofounded} `}
            {v.cofounders.map((f, i) => (
              <span key={f.name}>
                {i > 0 && ", "}
                {f.url ? (
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className={cn("font-semibold underline decoration-accent underline-offset-4", onPanel ? "text-on-panel" : "text-fg")}>
                    {f.name}
                  </a>
                ) : (
                  <span className={cn("font-semibold", onPanel ? "text-on-panel" : "text-fg")}>{f.name}</span>
                )}
                {f.role && ` (${f.role})`}
              </span>
            ))}
          </p>
        )}
        <ul className="mt-6 flex flex-wrap gap-2">
          {v.highlights.map((h) => (
            <li key={h} className={cn("rounded-full px-3.5 py-2 text-sm", onPanel ? "bg-on-panel/[0.08]" : "bg-fog")}>
              {h}
            </li>
          ))}
        </ul>
      </div>
      <div className={cn("flex flex-wrap items-end justify-between gap-6 border-t pt-6", onPanel ? "border-on-panel/15" : "border-line")}>
        <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {[
            [venturesCopy.role, v.role],
            [venturesCopy.since, v.since],
            [venturesCopy.status, v.status],
          ]
            .filter(([, val]) => val)
            .map(([k, val]) => (
            <div key={k}>
              <dt className={onPanel ? "text-on-panel/50" : "text-muted"}>{k}</dt>
              <dd className="mt-1 font-semibold">{val}</dd>
            </div>
          ))}
        </dl>
        {v.url && (
          <Button href={v.url} size="sm" variant={onPanel ? "on-panel" : "primary"}>
            {`${venturesCopy.visit} ${v.name}`}
          </Button>
        )}
      </div>
    </BentoTile>
  );
}

// Founder credibility up front: the company as a large dark tile, other ventures beside it.
export function Ventures({ ventures }: { ventures: Venture[] }) {
  if (!ventures.length) return null;
  const [lead, ...rest] = ventures;
  return (
    <Section id="ventures">
      <Container>
        <SectionHeading meta={sections.ventures} />
        <div className="grid grid-cols-12 gap-5">
          <Reveal className={cn("col-span-12", rest.length > 0 && "lg:col-span-8")}>
            <VentureTile v={lead} lead />
          </Reveal>
          {rest.map((v, i) => (
            <Reveal key={v.id} delay={0.1 + i * 0.08} className="col-span-12 lg:col-span-4">
              <VentureTile v={v} lead={false} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
