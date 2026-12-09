import { sections } from "@/lib/content/copy";
import type { ProcessStep } from "@/lib/content/types";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessNodes } from "./ProcessNodes";

export function Process({ steps }: { steps: ProcessStep[] }) {
  if (!steps.length) return null;
  return (
    <Section id="process">
      <Container>
        <SectionHeading meta={sections.process} />
        <ProcessNodes steps={steps} />
      </Container>
    </Section>
  );
}
