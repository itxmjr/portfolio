import { getContent } from "@/lib/content/queries";
import { bookingUrl, fullName } from "@/lib/content/links";
import { siteUrl } from "@/lib/siteUrl";
import { About } from "@/components/about/About";
import { Achievements } from "@/components/achievements/Achievements";
import { Contact } from "@/components/contact/Contact";
import { Hero } from "@/components/hero/Hero";
import { Process } from "@/components/process/Process";
import { Projects } from "@/components/projects/Projects";
import { Services } from "@/components/services/Services";
import { TerminalSection } from "@/components/terminal/TerminalSection";
import { Testimonials } from "@/components/testimonials/Testimonials";
import { Stats } from "@/components/ventures/Stats";
import { Ventures } from "@/components/ventures/Ventures";

export default async function Home() {
  const c = await getContent();
  const { profile } = c;
  const company = c.ventures.find((v) => v.kind === "company");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: fullName(profile),
        jobTitle: profile.headline,
        description: c.settings.seo.description,
        url: siteUrl,
        image: `${siteUrl}${profile.portrait.src}`,
        ...(profile.email && { email: `mailto:${profile.email}` }),
        address: { "@type": "PostalAddress", addressLocality: profile.location },
        knowsAbout: c.skills.flatMap((g) => g.skills.map((s) => s.name)),
        sameAs: Object.values(profile.socials).filter(Boolean),
        alumniOf: c.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
        ...(company && { worksFor: { "@id": `${siteUrl}/#org` } }),
      },
      ...(company
        ? [
            {
              "@type": "Organization",
              "@id": `${siteUrl}/#org`,
              name: company.name,
              description: company.description,
              ...(company.url && { url: company.url }),
              ...(company.logo && { logo: company.logo.src.startsWith("/") ? `${siteUrl}${company.logo.src}` : company.logo.src }),
              ...(/^\d{4}$/.test(company.since) && { foundingDate: company.since }),
              founder: [
                { "@id": `${siteUrl}/#person` },
                ...company.cofounders.map((f) => ({ "@type": "Person", name: f.name, ...(f.role && { jobTitle: f.role }), ...(f.url && { url: f.url }) })),
              ],
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD must be raw JSON; escape "<" so content can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main id="main">
        <Hero profile={profile} settings={c.settings} />
        <Stats stats={c.settings.stats} />
        <Ventures ventures={c.ventures} />
        <Projects projects={c.projects} profile={profile} />
        <Services services={c.services} bookingHref={bookingUrl(profile)} />
        <About profile={profile} experience={c.experience} education={c.education} certifications={c.certifications} skills={c.skills} radar={c.radar} />
        <Achievements items={c.achievements} />
        <Testimonials testimonials={c.testimonials} />
        <TerminalSection data={c} />
        <Process steps={c.process} />
        <Contact profile={profile} />
      </main>
    </>
  );
}
