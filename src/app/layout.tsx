import type { Metadata, Viewport } from "next";
import { getContent } from "@/lib/content/queries";
import { fullName } from "@/lib/content/links";
import { siteUrl } from "@/lib/siteUrl";
import { palette } from "@/lib/theme";
import { Providers } from "@/components/layout/Providers";
import { archivo, instrumentSerif, jetbrainsMono } from "./fonts";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, settings } = await getContent();
  const { seo } = settings;
  const name = fullName(profile);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.title, template: `%s · ${name}` },
    description: seo.description,
    applicationName: name,
    authors: [{ name, url: profile.socials.linkedin }],
    creator: name,
    keywords: seo.keywords,
    alternates: { canonical: "/" },
    openGraph: { type: "website", url: "/", siteName: name, locale: "en_US", title: seo.title, description: seo.description },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: palette.light.bg },
    { media: "(prefers-color-scheme: dark)", color: palette.dark.bg },
  ],
  colorScheme: "light dark",
};

// Lets anyone preview an accent with ?accent=violet|cyan|neon (kept for the tab session).
const accentPreview = `try{var p=new URLSearchParams(location.search).get("accent"),s=sessionStorage.getItem("accent-preview"),a=p||s;if(a&&/^(violet|cyan|neon)$/.test(a)){document.documentElement.dataset.accent=a;sessionStorage.setItem("accent-preview",a)}}catch(e){}`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { settings } = await getContent();
  return (
    <html
      lang="en"
      data-accent={settings.accent}
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${archivo.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: accentPreview }} />
      </head>
      <body className="relative bg-bg font-sans text-fg antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
