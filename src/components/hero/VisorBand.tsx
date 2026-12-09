import { cn } from "@/lib/cn";

interface BandProps {
  phrases: string[];
  className: string;
  track: string;
  dot: string;
}

function Band({ phrases, className, track, dot }: BandProps) {
  const doubled = [...phrases, ...phrases];
  return (
    <div className={cn("absolute inset-x-[-5%] overflow-hidden py-3 md:py-4", className)}>
      <div className={cn("flex w-max items-center whitespace-nowrap motion-reduce:animate-none", track)}>
        {doubled.map((p, i) => (
          <span key={`${p}-${i}`} className="flex items-center gap-6 pr-6 font-sans text-xl font-extrabold tracking-tight md:gap-10 md:pr-10 md:text-3xl">
            {p}
            <span className={cn("size-2 rotate-45 md:size-2.5", dot)} />
          </span>
        ))}
      </div>
    </div>
  );
}

// Two crossing marquee bands closing the hero.
export function VisorBand({ phrases }: { phrases: string[] }) {
  if (!phrases.length) return null;
  return (
    <div aria-hidden="true" className="relative h-[clamp(4.25rem,12svh,9rem)] shrink-0 overflow-hidden">
      <Band phrases={phrases} className="top-1/2 -translate-y-1/2 rotate-2 bg-accent text-on-accent" track="animate-marquee-reverse" dot="bg-on-accent" />
      <Band phrases={phrases} className="top-1/2 -translate-y-1/2 -rotate-2 bg-fg text-bg" track="animate-marquee" dot="bg-accent" />
    </div>
  );
}
