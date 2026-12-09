import { footerCopy, nav, ui } from "@/lib/content/copy";
import { bookingUrl, fullName, mailtoUrl, socialItems, whatsappUrl } from "@/lib/content/links";
import type { Profile } from "@/lib/content/types";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Magnetic } from "@/components/ui/Magnetic";
import { RevealText } from "@/components/ui/RevealText";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

const link = "transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-panel";

export function Footer({ profile }: { profile: Profile }) {
  const year = 2026;
  return (
    <footer className="relative mt-3 overflow-hidden border-t border-panel-line bg-panel text-on-panel md:mt-5">
      <Container className="pt-20 md:pt-24">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 sm:gap-y-16">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-h2-serif">{footerCopy.cta.serif}</p>
            <p className="text-h2-sans">{footerCopy.cta.sans}</p>
            <Button href={bookingUrl(profile)} variant="on-panel" icon="calendar" className="mt-10">
              {ui.bookCall}
            </Button>
          </div>
          <div className="col-span-12 sm:col-span-4 lg:col-span-2 lg:col-start-8">
            <p className="mb-5 text-sm text-on-panel/50">{footerCopy.navigate}</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 sm:block sm:space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 sm:col-span-8 lg:col-span-3">
            {(profile.email || profile.whatsapp) && (
              <>
                <p className="mb-5 text-sm text-on-panel/50">{footerCopy.sayHello}</p>
                <ul className="mb-10 space-y-3">
                  {profile.email && (
                    <li>
                      <a href={mailtoUrl(profile)} className={cn(link, "[overflow-wrap:anywhere]")}>
                        {profile.email}
                      </a>
                    </li>
                  )}
                  {profile.whatsapp && (
                    <li>
                      <a href={whatsappUrl(profile)} target="_blank" rel="noopener noreferrer" className={link}>
                        {profile.phone || ui.social.whatsapp}
                      </a>
                    </li>
                  )}
                </ul>
              </>
            )}
            <p className="mb-5 text-sm text-on-panel/50">{footerCopy.elsewhere}</p>
            <SocialLinks items={socialItems(profile)} inverted />
          </div>
        </div>
      </Container>

      <div aria-hidden="true" className="mt-16 select-none overflow-hidden whitespace-nowrap px-2 text-center text-[11vw] leading-[0.78] text-on-panel/[0.07]">
        <RevealText text={`${profile.firstName} ${profile.lastName}`} className="font-extrabold tracking-[-0.06em]" stagger={0.04} />
      </div>

      <Container className="flex items-center justify-between gap-4 border-t border-panel-line py-6 pr-20 text-xs text-on-panel/60 sm:gap-6 sm:py-8 sm:pr-24 sm:text-sm md:pr-28">
        <p className="leading-relaxed">
          © {year} {fullName(profile)} · {footerCopy.company}. {footerCopy.rights}
        </p>
        <Magnetic strength={0.4}>
          <a
            href="#top"
            aria-label={ui.backToTop}
            className="grid size-12 place-items-center rounded-full border-[1.5px] border-on-panel/30 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-panel"
          >
            <Icon name="arrowUp" className="size-4" />
          </a>
        </Magnetic>
      </Container>
    </footer>
  );
}
