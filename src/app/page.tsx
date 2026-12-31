import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ResumeSection } from "@/components/sections/resume-section";
import { ContactSection } from "@/components/sections/contact-section";
import { getPortfolioData } from "@/lib/data";
import { extractCredlyUsername } from "@/lib/credly";
import { getCredlyUsername, getSiteUrl } from "@/lib/env";
import { getSafeHref, isPlaceholder } from "@/lib/utils";

export const revalidate = 60;

export default async function HomePage() {
  const data = await getPortfolioData();
  const siteUrl = getSiteUrl();
  const credlyHandle =
    extractCredlyUsername(getCredlyUsername()) ?? "rahul-kumar-sharma.67c83448";
  const credlyProfileUrl = `https://www.credly.com/users/${encodeURIComponent(credlyHandle)}`;

  const sameAs = [
    getSafeHref(data.profile.githubUrl),
    getSafeHref(data.profile.linkedinUrl),
    getSafeHref(data.profile.instagramUrl),
    getSafeHref(data.profile.googleSkillsUrl),
    credlyProfileUrl,
  ].filter((url): url is string => Boolean(url && url.startsWith("https://")));

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.profile.fullName,
    jobTitle: data.profile.professionalTitle,
    description: data.profile.heroDescription,
    url: siteUrl,
    ...(data.profile.email && !isPlaceholder(data.profile.email)
      ? { email: `mailto:${data.profile.email}` }
      : {}),
    ...(data.profile.phone && !isPlaceholder(data.profile.phone)
      ? { telephone: data.profile.phone }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#8B5CF6] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-xl focus:outline-none"
      >
        Skip to main content
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar
        brandLogo={data.profile.brandLogo}
        resumeUrl={data.profile.resumeUrl}
      />
      <main id="main-content" tabIndex={-1}>
        <HeroSection profile={data.profile} />
        <AboutSection profile={data.profile} />
        <SkillsSection skills={data.skills} />
        <ProjectsSection projects={data.projects} />
        <EducationSection education={data.education} />
        <ExperienceSection
          experience={data.experience}
          experienceMode={data.profile.experienceMode}
        />
        <CertificationsSection
          certifications={data.certifications}
          googleSkillsUrl={data.profile.googleSkillsUrl}
          credlyUrl={credlyProfileUrl}
        />
        <ServicesSection services={data.services} />
        <ResumeSection resumeUrl={data.profile.resumeUrl} />
        <ContactSection profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
    </div>
  );
}
