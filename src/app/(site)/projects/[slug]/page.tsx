import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content/queries";
import { projectsCopy } from "@/lib/content/copy";
import { fullName } from "@/lib/content/links";
import { Container } from "@/components/layout/Container";
import { BentoTile } from "@/components/ui/BentoTile";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { TechLabel } from "@/components/ui/TechLabel";

export async function generateStaticParams() {
  const { projects } = await getContent();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { projects, profile } = await getContent();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${project.title} · ${fullName(profile)}`,
      description: project.summary,
      ...(project.cover && { images: [{ url: project.cover.src, alt: project.cover.alt }] }),
    },
  };
}

// "Label: detail" strings become a bold label plus body text.
function splitFeature(feature: string) {
  const i = feature.indexOf(":");
  if (i < 0) return { label: "", body: feature };
  const body = feature.slice(i + 1).trim();
  return { label: feature.slice(0, i), body: body.charAt(0).toUpperCase() + body.slice(1) };
}

const categoryLabel = Object.fromEntries(projectsCopy.filters.map((f) => [f.id, f.label]));

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const { projects } = await getContent();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const cover = project.cover;
  const shots = project.gallery;

  return (
    <main id="main">
      <article id="top">
        <Container className="pb-16 pt-32 md:pb-20 md:pt-40">
          <Reveal onLoad y={12}>
            <Link href="/#work" className="group inline-flex items-center gap-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg">
              <Icon name="arrowLeft" className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              {projectsCopy.back}
            </Link>
            <p className="mt-10 flex flex-wrap items-center gap-3 text-sm font-medium">
              <span className="rounded-full border border-line px-3 py-1">{categoryLabel[project.category]}</span>
              <span className="text-muted">{project.industry}</span>
              <span className="font-mono text-xs text-muted">{project.year}</span>
            </p>
          </Reveal>
          <h1 className="mt-6 max-w-[18ch] text-[clamp(2.75rem,6.5vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            <RevealText onLoad delay={0.1} text={project.title} />
          </h1>
          {project.subtitle && (
            <Reveal onLoad delay={0.25}>
              <p className="mt-3 font-serif text-[clamp(1.5rem,2.6vw,2.5rem)] italic text-accent-ink">{project.subtitle}</p>
            </Reveal>
          )}
          <Reveal onLoad delay={0.4} className="mt-8 grid grid-cols-12 items-end gap-x-6 gap-y-8">
            <p className="col-span-12 max-w-[52ch] text-lead md:col-span-7">{project.description}</p>
            <div className="col-span-12 flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              {project.liveUrl && <Button href={project.liveUrl}>{projectsCopy.viewLive}</Button>}
              {project.githubUrl && (
                <Button href={project.githubUrl} variant="secondary" icon="github">
                  {projectsCopy.viewCode}
                </Button>
              )}
            </div>
          </Reveal>
        </Container>

        {cover && (
          <Container>
            <Reveal onLoad delay={0.55} y={40}>
              <div className="overflow-hidden rounded-card border border-line bg-fog">
                <Image src={cover.src} alt={cover.alt} width={cover.width ?? 1600} height={cover.height ?? 900} priority sizes="(min-width: 1440px) 1330px, 95vw" className="h-auto w-full" />
              </div>
            </Reveal>
          </Container>
        )}

        {project.outcomes.length > 0 && (
          <Container className="pt-16 md:pt-24">
            <h2 className="sr-only">{projectsCopy.outcomes}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {project.outcomes.map((o, i) => (
                <Reveal key={o.title} delay={i * 0.08}>
                  <BentoTile tone={i === 0 ? "panel" : "glass"}>
                    <Icon name="check" className="size-6 text-accent" />
                    <p className="mt-6 text-h3">{o.title}</p>
                    <p className={i === 0 ? "mt-3 text-on-panel/70" : "mt-3 text-muted"}>{o.body}</p>
                  </BentoTile>
                </Reveal>
              ))}
            </div>
          </Container>
        )}

        <Container className="grid grid-cols-12 gap-x-6 gap-y-14 py-24 md:py-32 lg:gap-x-10">
          <aside className="col-span-12 lg:col-span-4">
            <dl className="space-y-8 lg:sticky lg:top-28">
              <div className="border-t border-line pt-5">
                <dt className="text-sm text-muted">{projectsCopy.role}</dt>
                <dd className="mt-2 font-semibold">{project.role}</dd>
              </div>
              <div className="border-t border-line pt-5">
                <dt className="text-sm text-muted">{projectsCopy.stack}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="inline-flex items-center rounded-full border border-line bg-surface px-3.5 py-2 text-sm transition-[background-color,color,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-fg hover:bg-fg hover:text-bg">
                      <TechLabel name={t} />
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>

          {project.features.length > 0 && (
            <section className="col-span-12 lg:col-span-8" aria-labelledby="features-title">
              <h2 id="features-title" className="text-h2-sans">
                {projectsCopy.built}
              </h2>
              <ol className="mt-12">
                {project.features.map((f, i) => {
                  const { label, body } = splitFeature(f);
                  return (
                    <li key={f} className="group grid grid-cols-12 gap-x-6 border-t border-line py-7 transition-colors duration-300 last:border-b hover:border-fg">
                      <span className="col-span-2 font-serif text-3xl leading-none text-muted transition-colors duration-300 group-hover:text-accent-ink md:col-span-1">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="col-span-10 md:col-span-11">
                        {label && <h3 className="text-xl font-bold tracking-tight">{label}</h3>}
                        <p className="mt-2 max-w-[60ch] text-muted">{body}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}
        </Container>

        {shots.length > 0 && (
          <section className="pb-24 md:pb-32">
            <Container>
              <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
                {shots.map((shot, i) => (
                  <Reveal key={shot.src} delay={(i % 2) * 0.1} className={i === 0 && shots.length % 2 === 1 ? "md:col-span-2" : undefined}>
                    <figure className="group">
                      <div className="overflow-hidden rounded-card border border-line bg-fog">
                        <Image src={shot.src} alt={shot.alt} width={shot.width ?? 1600} height={shot.height ?? 900} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full transition-transform duration-700 ease-snap group-hover:scale-[1.02]" />
                      </div>
                      <figcaption className="mt-3 text-sm text-muted">{shot.alt}</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        )}

        {next && next.slug !== project.slug && (
          <Container className="pb-24 md:pb-32">
            <Link
              href={`/projects/${next.slug}`}
              className="group relative isolate -mx-4 flex items-end justify-between gap-6 overflow-hidden rounded-card border-t border-line px-4 py-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg md:-mx-8 md:px-8 md:py-14"
            >
              <span aria-hidden="true" className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-sweep transition-transform duration-500 ease-snap group-hover:scale-y-100" />
              <span className="transition-colors duration-500 group-hover:text-on-panel">
                <span className="block text-sm font-medium opacity-70">{projectsCopy.next}</span>
                <span className="mt-2 block text-h2-sans">{next.title}</span>
              </span>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border-[1.5px] border-fg transition-[background-color,border-color,color,rotate] duration-500 ease-snap group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                <Icon name="arrowUpRight" />
              </span>
            </Link>
          </Container>
        )}
      </article>
    </main>
  );
}
