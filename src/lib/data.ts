import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCE,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SKILLS,
} from "@/config/portfolio-defaults";
import { fetchCredlyBadges } from "@/lib/credly";
import { getCredlyUsername, getGoogleSkillsUrl, isDatabaseConfigured } from "@/lib/env";
import { getPrisma } from "@/lib/prisma";
import type {
  CertificationDTO,
  ContactMessageDTO,
  EducationDTO,
  ExperienceDTO,
  PortfolioBundle,
  ProfileDTO,
  ProjectDTO,
  SkillDTO,
} from "@/types/portfolio";

export async function getPortfolioData(): Promise<PortfolioBundle> {
  const dbConfigured = isDatabaseConfigured();
  const prisma = getPrisma();

  if (!prisma) {
    let certs = DEFAULT_CERTIFICATIONS;
    const credlyUser = getCredlyUsername();
    if (credlyUser) {
      const credlyRes = await fetchCredlyBadges(credlyUser);
      if (credlyRes.ok && credlyRes.badges.length > 0) {
        certs = credlyRes.badges;
      }
    }
    const envGoogleSkills = getGoogleSkillsUrl();
    return {
      profile: envGoogleSkills
        ? { ...DEFAULT_PROFILE, googleSkillsUrl: envGoogleSkills }
        : DEFAULT_PROFILE,
      projects: DEFAULT_PROJECTS,
      skills: DEFAULT_SKILLS,
      education: DEFAULT_EDUCATION,
      experience: DEFAULT_EXPERIENCE,
      certifications: certs,
      services: DEFAULT_SERVICES,
      source: "defaults",
      dbConfigured,
    };
  }

  try {
    const [profile, projects, skills, education, experience, certifications] =
      await Promise.all([
        prisma.profile.findUnique({ where: { slug: "primary" } }),
        prisma.project.findMany({
          orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
        }),
        prisma.skill.findMany({
          where: { isVisible: true },
          orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        }),
        prisma.education.findMany({
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        }),
        prisma.experience.findMany({
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        }),
        prisma.certification.findMany({
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        }),
      ]);

    // Respect real database state even when tables are intentionally emptied in Admin.
    // Only fall back to DEFAULT_PROFILE if no primary profile row has been seeded yet.
    const mappedProfile: ProfileDTO = profile
      ? {
          id: profile.id,
          slug: profile.slug,
          fullName: profile.fullName,
          brandLogo: profile.brandLogo,
          professionalTitle: profile.professionalTitle,
          headline: profile.headline,
          shortIntro: profile.shortIntro,
          heroDescription: profile.heroDescription,
          aboutDescription: profile.aboutDescription,
          journeySummary: profile.journeySummary,
          goalsSummary: profile.goalsSummary,
          approachSummary: profile.approachSummary,
          location: profile.location,
          email: profile.email,
          phone: profile.phone,
          githubUrl: profile.githubUrl,
          linkedinUrl: profile.linkedinUrl,
          instagramUrl: profile.instagramUrl,
          googleSkillsUrl: profile.googleSkillsUrl ?? getGoogleSkillsUrl(),
          resumeUrl: profile.resumeUrl,
          profileImageUrl: profile.profileImageUrl,
          isAvailable: profile.isAvailable,
          availabilityLabel: profile.availabilityLabel,
          experienceMode: profile.experienceMode,
        }
      : DEFAULT_PROFILE;

    const mappedProjects: ProjectDTO[] = projects.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      category: p.category,
      techStack: p.techStack,
      features: p.features,
      thumbnailUrl: p.thumbnailUrl,
      githubUrl: p.githubUrl,
      liveUrl: p.liveUrl,
      isFeatured: p.isFeatured,
      isTemplate: p.isTemplate,
      sortOrder: p.sortOrder,
      createdAt: p.createdAt.toISOString(),
    }));

    const mappedSkills: SkillDTO[] = skills.map((s) => ({
      id: s.id,
      name: s.name,
      category: s.category,
      description: s.description,
      proficiency: s.proficiency,
      iconKey: s.iconKey,
      isVisible: s.isVisible,
      sortOrder: s.sortOrder,
    }));

    const mappedEducation: EducationDTO[] = education.map((e) => ({
      id: e.id,
      institution: e.institution,
      degree: e.degree,
      course: e.course,
      academicYear: e.academicYear,
      coursework: e.coursework,
      achievements: e.achievements,
      isTemplate: e.isTemplate,
      sortOrder: e.sortOrder,
    }));

    const mappedExperience: ExperienceDTO[] = experience.map((x) => ({
      id: x.id,
      title: x.title,
      organization: x.organization,
      period: x.period,
      type: x.type,
      description: x.description,
      highlights: x.highlights,
      isTemplate: x.isTemplate,
      sortOrder: x.sortOrder,
    }));

    let mappedCertifications: CertificationDTO[] = certifications.map((c) => ({
      id: c.id,
      name: c.name,
      organization: c.organization,
      issueDate: c.issueDate,
      imageUrl: c.imageUrl,
      verifyUrl: c.verifyUrl,
      isTemplate: c.isTemplate,
      sortOrder: c.sortOrder,
    }));

    const onlyTemplates =
      mappedCertifications.length === 0 ||
      mappedCertifications.every((c) => c.isTemplate);
    const credlyUser = getCredlyUsername();
    if (onlyTemplates && credlyUser) {
      const credlyRes = await fetchCredlyBadges(credlyUser);
      if (credlyRes.ok && credlyRes.badges.length > 0) {
        mappedCertifications = credlyRes.badges;
      }
    }

    return {
      profile: mappedProfile,
      projects: mappedProjects,
      skills: mappedSkills,
      education: mappedEducation,
      experience: mappedExperience,
      certifications: mappedCertifications,
      services: DEFAULT_SERVICES,
      source: "database",
      dbConfigured,
    };
  } catch (error) {
    console.error("[Portfolio Data] Database query failed, using defaults:", error);
    return {
      profile: DEFAULT_PROFILE,
      projects: DEFAULT_PROJECTS,
      skills: DEFAULT_SKILLS,
      education: DEFAULT_EDUCATION,
      experience: DEFAULT_EXPERIENCE,
      certifications: DEFAULT_CERTIFICATIONS,
      services: DEFAULT_SERVICES,
      source: "defaults",
      dbConfigured,
    };
  }
}

export async function getAdminSkills(): Promise<SkillDTO[]> {
  const prisma = getPrisma();
  if (!prisma) {
    return DEFAULT_SKILLS;
  }
  try {
    const rows = await prisma.skill.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
    return rows.map((s) => ({
      id: s.id,
      name: s.name,
      category: s.category,
      description: s.description,
      proficiency: s.proficiency,
      iconKey: s.iconKey,
      isVisible: s.isVisible,
      sortOrder: s.sortOrder,
    }));
  } catch (error) {
    console.error("[getAdminSkills] DB error:", error);
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectDTO | null> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const p = await prisma.project.findUnique({ where: { slug } });
      if (!p) {
        // When DB is reachable and record does not exist, truthfully return null (404)
        return null;
      }
      return {
        id: p.id,
        slug: p.slug,
        title: p.title,
        shortDescription: p.shortDescription,
        fullDescription: p.fullDescription,
        category: p.category,
        techStack: p.techStack,
        features: p.features,
        thumbnailUrl: p.thumbnailUrl,
        githubUrl: p.githubUrl,
        liveUrl: p.liveUrl,
        isFeatured: p.isFeatured,
        isTemplate: p.isTemplate,
        sortOrder: p.sortOrder,
        createdAt: p.createdAt.toISOString(),
      };
    } catch (error) {
      console.error("[Project lookup] DB error:", error);
      return null;
    }
  }
  return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
}

export async function getAllProjectSlugs(): Promise<string[]> {
  const data = await getPortfolioData();
  return data.projects.map((p) => p.slug);
}

export async function getAdminMessages(): Promise<{
  messages: ContactMessageDTO[];
  dbConfigured: boolean;
  dbError: boolean;
}> {
  const prisma = getPrisma();
  if (!prisma) {
    return { messages: [], dbConfigured: false, dbError: false };
  }
  try {
    const rows = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return {
      dbConfigured: true,
      dbError: false,
      messages: rows.map((r) => ({
        id: r.id,
        fullName: r.fullName,
        email: r.email,
        subject: r.subject,
        message: r.message,
        status: r.status,
        emailSent: r.emailSent,
        createdAt: r.createdAt.toISOString(),
      })),
    };
  } catch (error) {
    console.error("[Admin messages] DB error:", error);
    return { messages: [], dbConfigured: true, dbError: true };
  }
}

export async function getAdminStats() {
  const prisma = getPrisma();
  if (!prisma) {
    return {
      dbConfigured: false,
      dbError: false,
      projects: DEFAULT_PROJECTS.length,
      skills: DEFAULT_SKILLS.length,
      education: DEFAULT_EDUCATION.length,
      experience: DEFAULT_EXPERIENCE.length,
      certifications: DEFAULT_CERTIFICATIONS.length,
      messages: 0,
      unreadMessages: 0,
    };
  }
  try {
    const [projects, skills, education, experience, certifications, messages, unreadMessages] =
      await Promise.all([
        prisma.project.count(),
        prisma.skill.count(),
        prisma.education.count(),
        prisma.experience.count(),
        prisma.certification.count(),
        prisma.contactMessage.count(),
        prisma.contactMessage.count({ where: { status: "UNREAD" } }),
      ]);
    return {
      dbConfigured: true,
      dbError: false,
      projects,
      skills,
      education,
      experience,
      certifications,
      messages,
      unreadMessages,
    };
  } catch (error) {
    console.error("[getAdminStats] DB error:", error);
    return {
      dbConfigured: true,
      dbError: true,
      projects: 0,
      skills: 0,
      education: 0,
      experience: 0,
      certifications: 0,
      messages: 0,
      unreadMessages: 0,
    };
  }
}
