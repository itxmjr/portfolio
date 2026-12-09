import { projectsCopy, sections } from "@/lib/content/copy";
import type { Profile, Project } from "@/lib/content/types";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "./ProjectGrid";

export function Projects({ projects, profile }: { projects: Project[]; profile: Profile }) {
  if (!projects.length) return null;
  return (
    <Section id="work">
      <Container>
        <SectionHeading meta={sections.work} />
        <ProjectGrid projects={projects} />
        {profile.socials.github && (
          <Reveal className="mt-12 flex justify-center">
            <Button href={profile.socials.github} variant="secondary" icon="github">
              {projectsCopy.allOnGithub}
            </Button>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
