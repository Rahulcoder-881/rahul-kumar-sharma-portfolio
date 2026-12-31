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

export const revalidate = 60;

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar
        brandLogo={data.profile.brandLogo}
        resumeUrl={data.profile.resumeUrl}
      />
      <main>
        <HeroSection profile={data.profile} />
        <AboutSection profile={data.profile} />
        <SkillsSection skills={data.skills} />
        <ProjectsSection projects={data.projects} />
        <EducationSection education={data.education} />
        <ExperienceSection
          experience={data.experience}
          experienceMode={data.profile.experienceMode}
        />
        <CertificationsSection certifications={data.certifications} />
        <ServicesSection services={data.services} />
        <ResumeSection resumeUrl={data.profile.resumeUrl} />
        <ContactSection profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
    </div>
  );
}
