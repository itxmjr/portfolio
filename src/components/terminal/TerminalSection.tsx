import { sections, terminalCopy } from "@/lib/content/copy";
import type { TerminalData } from "@/lib/terminal";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TerminalPlayground } from "./TerminalPlayground";

export function TerminalSection({ data }: { data: TerminalData }) {
  return (
    <Section id="terminal">
      <Container>
        <SectionHeading meta={sections.terminal} />
        <TerminalPlayground data={data} hint={terminalCopy.hint} />
      </Container>
    </Section>
  );
}
