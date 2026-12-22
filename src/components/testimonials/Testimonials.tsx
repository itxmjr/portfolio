import Image from "next/image";
import { sections } from "@/lib/content/copy";
import type { Testimonial } from "@/lib/content/types";
import { cn } from "@/lib/cn";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { BentoTile } from "@/components/ui/BentoTile";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

// First quote is set large on a dark tile; the rest sit beside it as glass tiles.
export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length) return null;
  return (
    <Section id="testimonials">
      <Container>
        <SectionHeading meta={sections.testimonials} />
        <div className="grid grid-cols-12 gap-5">
          {testimonials.map((t, i) => {
            const lead = i === 0;
            return (
              <Reveal key={t.id} delay={(i % 3) * 0.08} className={cn("col-span-12", lead ? "lg:col-span-7 lg:row-span-2" : "md:col-span-6 lg:col-span-5")}>
                <BentoTile tone={lead ? "panel" : "glass"}>
                  <figure className="flex h-full flex-col justify-between gap-8">
                  <span aria-hidden="true" className={cn("block h-[0.5em] font-serif leading-none text-accent", lead ? "text-[7rem]" : "text-7xl")}>“</span>
                  <blockquote className={cn("font-serif", lead ? "text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.15]" : "text-xl leading-snug md:text-2xl")}>
                    {t.quote}
                  </blockquote>
                  <figcaption className="flex items-center gap-4">
                    {t.avatar ? (
                      <Image src={t.avatar.src} alt={t.avatar.alt} width={48} height={48} className="size-12 rounded-full object-cover" />
                    ) : (
                      <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-accent text-sm font-bold text-on-accent">
                        {initials(t.name)}
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{t.name}</span>
                      <span className={cn("block text-sm", lead ? "text-on-panel/60" : "text-muted")}>
                        {t.role} · {t.company}
                      </span>
                    </span>
                    {t.url && (
                      <a
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={/linkedin\.com/.test(t.url) ? `${t.name} on LinkedIn` : `${t.company || t.name} website`}
                        className="grid size-10 place-items-center rounded-full border border-current/20 transition-colors hover:bg-accent hover:text-on-accent"
                      >
                        <Icon name={/linkedin\.com/.test(t.url) ? "linkedin" : "external"} className="size-4" />
                      </a>
                    )}
                  </figcaption>
                  </figure>
                </BentoTile>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
