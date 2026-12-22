import type { Stat } from "@/lib/content/types";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "./Counter";

export function Stats({ stats }: { stats: Stat[] }) {
  if (!stats.length) return null;
  return (
    <section aria-label="Highlights" className="relative pt-12 md:pt-20">
      <Container>
        <dl className={`grid grid-cols-2 border-y border-line ${stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="border-line py-7 odd:border-r sm:px-2 md:py-10 lg:border-r lg:last:border-r-0 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 [&:last-child:nth-child(odd)]:col-span-2 [&:last-child:nth-child(odd)]:border-r-0 lg:[&:last-child:nth-child(odd)]:col-span-1">
              <div className="flex flex-col px-4 md:px-6">
                <dt className="order-2 mt-2 text-sm text-muted">{s.label}</dt>
                <dd className="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-none tracking-tight">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
