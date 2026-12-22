import { ui } from "@/lib/content/copy";
import { bookingUrl, socialItems } from "@/lib/content/links";
import type { Profile, Settings } from "@/lib/content/types";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Magnetic } from "@/components/ui/Magnetic";
import { PingDot } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeroPortrait } from "./HeroPortrait";
import { Typewriter } from "./Typewriter";
import { VisorBand } from "./VisorBand";

// Hero + band fill one viewport: a top rule, the two-voice name, a bottom rule with lead and actions.
export function Hero({ profile, settings }: { profile: Profile; settings: Settings }) {
  // "ur Rehman" -> a small serif particle + the heavy surname, so the line stays compact around the portrait.
  const parts = profile.lastName.trim().split(/\s+/);
  const lastMain = parts.pop() ?? "";
  const lastLead = parts.join(" ");
  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden pt-18 md:pt-20">
      <Container className="relative flex flex-1 flex-col pb-[clamp(0.75rem,2svh,1.25rem)] pt-[clamp(0.5rem,1.5svh,1.5rem)]">
        <Reveal onLoad delay={0.05} y={12}>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-line pb-3 text-sm font-medium">
            <span className="flex min-w-0 items-center gap-2">
              <span className="font-mono text-xs text-accent-ink">{">"}</span>
              {settings.typewriterEnabled && profile.roles.length ? (
                <Typewriter words={profile.roles} className="truncate" />
              ) : (
                <span>{profile.headline}</span>
              )}
            </span>
            <span className="flex w-full items-center justify-between gap-5 sm:w-auto">
              {profile.available && (
                <span className="flex items-center gap-2.5 whitespace-nowrap">
                  <PingDot />
                  {profile.availability}
                </span>
              )}
              <span aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />
              <SocialLinks items={socialItems(profile).slice(0, 3)} size="sm" />
            </span>
          </div>
        </Reveal>

        <div className="relative flex flex-1 items-center py-[clamp(0.5rem,2.5svh,1.75rem)]">
          <h1 className="relative z-0 flex w-full flex-col">
            <span className="sr-only">{`M ${profile.firstName} ${profile.lastName} — ${profile.headline}`}</span>
            <span aria-hidden="true" className="flex items-baseline gap-[0.08em]">
              <RevealText onLoad delay={0.08} text="M" className="font-serif text-[clamp(2rem,min(6.5vw,7.5svh),6.5rem)] italic leading-none text-accent-ink max-sm:text-[9vw]" />
              <RevealText onLoad delay={0.1} text={profile.firstName} className="text-hero-serif max-sm:text-[24vw]" />
              <RevealText onLoad delay={0.15} text="." className="text-hero-serif text-accent max-sm:text-[24vw]" />
            </span>
            <span aria-hidden="true" className="flex items-start gap-[0.06em] self-end">
              {lastLead && (
                <RevealText onLoad delay={0.18} text={lastLead} className="pt-[0.2em] font-serif text-[clamp(2rem,min(6.5vw,7.5svh),6.5rem)] italic leading-none text-accent-ink max-sm:text-[9vw]" />
              )}
              <RevealText onLoad delay={0.2} text={lastMain} className="text-hero-sans text-right max-sm:text-[19vw]" />
            </span>
          </h1>
        </div>

        <div className="-mt-6 flex justify-center md:hidden">
          <HeroPortrait portrait={profile.portrait} />
        </div>

        <div className="relative z-20 grid grid-cols-12 items-center gap-x-6 gap-y-3 pt-[clamp(0.75rem,2svh,1.25rem)] md:gap-y-5">
          <Reveal onLoad delay={0.35} className="col-span-12 md:col-span-5">
            <div className="border-t border-line pt-3 md:pt-4">
              <p className="max-w-[36ch] text-lead max-sm:text-xl">{profile.lead}</p>
            </div>
          </Reveal>
          <div className="hidden md:col-span-2 md:block" aria-hidden="true" />
          <Reveal onLoad delay={0.45} className="col-span-12 flex flex-wrap items-center gap-2 sm:gap-3 md:col-span-5 md:justify-end md:gap-4">
            <Button href={bookingUrl(profile)} icon="calendar">
              {ui.bookCall}
            </Button>
            <Button href="#work" variant="secondary">
              {ui.seeWork}
            </Button>
            <div className="hidden lg:block">
              <Magnetic strength={0.4}>
                <a
                  href="#ventures"
                  aria-label={ui.scrollDown}
                  className="grid size-14 place-items-center rounded-full border-[1.5px] border-line transition-colors duration-300 hover:border-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg"
                >
                  <Icon name="arrowDown" className="size-4 animate-nudge motion-reduce:animate-none" />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </Container>
      <div className="pointer-events-none absolute bottom-12 left-1/2 z-10 hidden -translate-x-1/2 md:block lg:bottom-14">
        <HeroPortrait portrait={profile.portrait} />
      </div>
      <div className="relative z-20">
        <VisorBand phrases={settings.band} />
      </div>
    </section>
  );
}
