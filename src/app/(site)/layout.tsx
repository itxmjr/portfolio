import { getContent } from "@/lib/content/queries";
import { bookingUrl, socialItems } from "@/lib/content/links";
import { ui } from "@/lib/content/copy";
import type { TerminalData } from "@/lib/terminal";
import { Background } from "@/components/background/Background";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SocialFab } from "@/components/layout/SocialFab";
import { Splash, splashGate } from "@/components/splash/Splash";
import { TerminalOverlay } from "@/components/terminal/TerminalOverlay";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const content = await getContent();
  const { profile, settings } = content;
  const terminal: TerminalData = content;
  return (
    <>
      {settings.splashEnabled && (
        <>
          <script dangerouslySetInnerHTML={{ __html: splashGate }} />
          {/* Pre-hydration cover so the page never flashes before the splash mounts. */}
          <div aria-hidden="true" className="fixed inset-0 z-[199] hidden bg-bg [html[data-splash=on]_&]:block" />
          <Splash data={terminal} />
        </>
      )}
      <Background kind={settings.background} />
      <a href="#main" className="sr-only z-120 rounded-full bg-fg px-5 py-3 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {ui.skipLink}
      </a>
      <div className="relative z-10">
        <Header wordmark={{ serif: `M ${profile.firstName}`, sans: profile.lastName }} bookingHref={bookingUrl(profile)} socials={socialItems(profile)} />
        {children}
        <Footer profile={profile} />
      </div>
      <SocialFab items={socialItems(profile, { withWhatsapp: true }).slice(0, 5)} />
      <TerminalOverlay data={terminal} />
    </>
  );
}
