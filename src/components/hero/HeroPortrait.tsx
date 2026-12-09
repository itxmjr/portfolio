import Image from "next/image";
import type { Media } from "@/lib/content/types";

// Cut-out portrait rising from the bottom between the two halves of the name, with an accent halo behind it.
export function HeroPortrait({ portrait }: { portrait: Media }) {
  return (
    <div className="relative aspect-square h-[min(78vw,21rem)] w-auto shrink-0 select-none sm:h-[clamp(20rem,52svh,30rem)] md:h-[clamp(22rem,58svh,40rem)]">
      <div
        aria-hidden="true"
        className="hero-anim absolute inset-[12%] animate-fade-up rounded-full bg-[radial-gradient(circle_at_50%_55%,color-mix(in_oklab,var(--accent)_55%,transparent),transparent_68%)] blur-2xl [--rise:0px] motion-reduce:animate-none"
      />
      <div className="hero-anim absolute inset-0 block animate-settle motion-reduce:animate-none">
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 640px) 70vw, (max-width: 1024px) 50vw, 40vw"
          className="object-contain object-bottom drop-shadow-2xl [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,black_72%,transparent),linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
        />
      </div>
    </div>
  );
}
