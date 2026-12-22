import { aboutCopy, sections } from "@/lib/content/copy";
import type { Content } from "@/lib/content/types";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { BentoTile } from "@/components/ui/BentoTile";
import { Button } from "@/components/ui/Button";
import { PingDot } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WordsReveal } from "@/components/ui/WordsReveal";
import { Certifications } from "./Certifications";
import { Toolkit } from "./Toolkit";

type AboutProps = Pick<Content, "profile" | "experience" | "education" | "certifications" | "skills" | "radar">;

// Bento: statement + snapshot, bio + experience, education, certifications, toolkit + radar.
export function About({ profile, experience, education, certifications, skills, radar }: AboutProps) {
  const edu = education[0];
  const snapshot = [
    [aboutCopy.snapshot.role, profile.headline],
    [aboutCopy.snapshot.based, profile.location],
    ...(edu ? [[aboutCopy.snapshot.studying, `${edu.degree}, ${edu.school}`]] : []),
    [aboutCopy.snapshot.time, profile.timezone],
  ];

  return (
    <Section id="about">
      <Container>
        <SectionHeading meta={sections.about} />
        <div className="grid grid-cols-12 gap-5">
          <Reveal className="col-span-12 lg:col-span-8">
            <BentoTile tone="panel" className="flex min-h-[22rem] items-end md:p-10">
              <WordsReveal text={profile.statement} className="text-statement" />
            </BentoTile>
          </Reveal>

          <Reveal delay={0.08} className="col-span-12 md:col-span-6 lg:col-span-4">
            <BentoTile className="flex flex-col justify-between gap-8">
              <dl className="space-y-5">
                {snapshot.map(([k, v]) => (
                  <div key={k} className="border-b border-line pb-4 last:border-0 last:pb-0">
                    <dt className="text-sm text-muted">{k}</dt>
                    <dd className="mt-1 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              {profile.available && (
                <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line px-4 py-2 text-sm font-medium">
                  <PingDot />
                  {profile.availability}
                </p>
              )}
            </BentoTile>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-6">
            <BentoTile className="flex flex-col justify-between gap-8">
              <div>
                <p className="text-eyebrow text-accent-ink">{aboutCopy.bioKicker}</p>
                {profile.bio.map((p, i) => (
                  <p key={i} className={i === 0 ? "mt-5 text-lead" : "mt-5 leading-relaxed text-muted"}>
                    {p}
                  </p>
                ))}
              </div>
              {profile.resumeUrl && (
                <div>
                  <Button href={profile.resumeUrl} variant="secondary" icon="download" size="sm">
                    {aboutCopy.resume}
                  </Button>
                </div>
              )}
            </BentoTile>
          </Reveal>

          <Reveal delay={0.08} className="col-span-12 md:col-span-6 md:row-span-2">
            <BentoTile>
              <p className="text-eyebrow text-accent-ink">{aboutCopy.experienceKicker}</p>
              <ol className="mt-6 space-y-6 border-l border-line pl-6">
                {experience.map((e) => (
                  <li key={e.id} className="group/exp relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[1.86rem] top-1.5 size-3 rounded-full border-2 border-bg bg-fg transition-[background-color,scale] duration-300 group-hover/exp:scale-125 group-hover/exp:bg-accent"
                    />
                    <p className="font-mono text-xs text-muted">{e.period}</p>
                    <h4 className="mt-1 text-lg font-bold tracking-tight">
                      {e.role} <span className="font-serif text-xl font-normal italic text-accent-ink">
                        @{" "}
                        {e.url ? (
                          <a href={e.url} target="_blank" rel="noopener noreferrer" className="underline decoration-accent/50 underline-offset-4 hover:decoration-accent">
                            {e.org}
                          </a>
                        ) : (
                          e.org
                        )}
                      </span>
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{e.description}</p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {e.tags.map((t) => (
                        <li key={t} className="rounded-full bg-fog px-2.5 py-1 text-xs">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </BentoTile>
          </Reveal>

          {edu && (
            <Reveal className="col-span-12 md:col-span-6">
              <BentoTile tone="fog">
                <p className="text-eyebrow text-accent-ink">{aboutCopy.educationKicker}</p>
                <h4 className="mt-5 text-h3">{edu.degree}</h4>
                <p className="mt-1 font-serif text-xl italic">
                  {edu.school} · {edu.period}
                </p>
                <p className="mt-4 leading-relaxed text-muted">{edu.detail}</p>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                  {edu.stats.map((s) => (
                    <div key={s.label} className="rounded-panel border border-line bg-surface/70 p-4">
                      <dt className="text-xs text-muted">{s.label}</dt>
                      <dd className="mt-1 font-serif text-3xl">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </BentoTile>
            </Reveal>
          )}

          <Reveal className="col-span-12">
            <Toolkit groups={skills} axes={radar} />
          </Reveal>

          {certifications.length > 0 && (
            <Reveal className="col-span-12">
              <Certifications items={certifications} />
            </Reveal>
          )}
        </div>
      </Container>
    </Section>
  );
}
