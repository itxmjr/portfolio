import { sections } from "@/lib/content/copy";
import type { Service } from "@/lib/content/types";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceList } from "./ServiceList";

export function Services({ services, bookingHref }: { services: Service[]; bookingHref: string }) {
  if (!services.length) return null;
  return (
    <Section id="services">
      <Container>
        <SectionHeading meta={sections.services} />
        <ServiceList services={services} bookingHref={bookingHref} />
      </Container>
    </Section>
  );
}
