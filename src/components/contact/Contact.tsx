import { contactCopy } from "@/lib/content/copy";
import { gmailUrl, mailtoUrl, socialItems, whatsappUrl } from "@/lib/content/links";
import type { Profile } from "@/lib/content/types";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { RuleLine } from "@/components/ui/RuleLine";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { CalEmbed } from "./CalEmbed";
import { ContactRow } from "./ContactRow";

// The one fully accent section: contact rows on the left, Cal.com booking on the right.
export function Contact({ profile }: { profile: Profile }) {
  const wa = whatsappUrl(profile);
  const gmail = gmailUrl(profile);
  return (
    <section id="contact" className="relative px-3 pb-3 md:px-5 md:pb-5">
      <div className="mx-auto max-w-[1600px] overflow-hidden rounded-shell bg-accent text-on-accent">
        <Container className="py-12 sm:py-16 md:py-[clamp(3.5rem,7vw,6rem)]">
          <header className="mb-10 md:mb-16">
            <div className="flex items-center gap-4 md:gap-6">
              <span className="text-eyebrow">{contactCopy.kicker}</span>
              <RuleLine className="flex-1" />
            </div>
            <h2 className="mt-8 md:mt-10">
              <RevealText text={contactCopy.headline.serif} className="text-h2-serif" />
              <RevealText text={contactCopy.headline.sans} className="text-h2-sans" delay={0.15} stagger={0.02} />
            </h2>
            <p className="mt-6 max-w-[46ch] text-lead">{contactCopy.lead}</p>
          </header>
          <div className="grid grid-cols-12 gap-x-6 gap-y-14 lg:gap-x-10">
            <Reveal className="col-span-12 lg:col-span-5">
              <div className="divide-y divide-on-accent/15 border-y border-on-accent/15">
                {wa && <ContactRow href={wa} icon="whatsapp" label={contactCopy.whatsapp.hint} value={contactCopy.whatsapp.label} />}
                {gmail && <ContactRow href={gmail} icon="mail" label={contactCopy.email.hint} value={profile.email} />}
                {profile.calUrl && <ContactRow href={profile.calUrl} icon="calendar" label={contactCopy.cal.hint} value={contactCopy.cal.label} />}
              </div>
              {profile.email && (
                <a
                  href={mailtoUrl(profile)}
                  className="mt-5 inline-block text-sm underline decoration-on-accent/30 underline-offset-4 transition-colors hover:decoration-on-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-accent"
                >
                  {profile.email}
                </a>
              )}
              <SocialLinks items={socialItems(profile)} className="mt-10 [&_a]:border-on-accent/40 [&_a]:text-on-accent [&_a:hover]:border-on-accent [&_a:hover]:bg-on-accent [&_a:hover]:text-accent" />
            </Reveal>
            {profile.calUrl && (
              <Reveal delay={0.15} className="col-span-12 lg:col-span-7">
                <div className="rounded-card bg-surface p-2 text-fg md:p-3">
                  <CalEmbed url={profile.calUrl} />
                </div>
              </Reveal>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}
