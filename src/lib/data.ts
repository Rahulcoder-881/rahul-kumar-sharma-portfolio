import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCE,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SKILLS,
} from "@/config/portfolio-defaults";
import { isDatabaseConfigured } from "@/lib/env";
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
          githubUrl: profile.githubUrl,
          linkedinUrl: profile.linkedinUrl,
          resumeUrl: profile.resumeUrl,
          profileImageUrl: profile.profileImageUrl,
          isAvailable: profile.isAvailable,
          availabilityLabel: profile.availabilityLabel,
          experienceMode: profile.experienceMode,
        }
      : DEFAULT_PROFILE;

    const mappedProjects: ProjectDTO[] =
      projects.length > 0
        ? projects.map((p) => ({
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
          }))
        : DEFAULT_PROJECTS;

    const mappedSkills: SkillDTO[] =
      skills.length > 0
        ? skills.map((s) => ({
            id: s.id,
            name: s.name,
            category: s.category,
            description: s.description,
            proficiency: s.proficiency,
            iconKey: s.iconKey,
            isVisible: s.isVisible,
            sortOrder: s.sortOrder,
          }))
        : DEFAULT_SKILLS;

    const mappedEducation: EducationDTO[] =
      education.length > 0
        ? education.map((e) => ({
            id: e.id,
            institution: e.institution,
            degree: e.degree,
            course: e.course,
            academicYear: e.academicYear,
            coursework: e.coursework,
            achievements: e.achievements,
            isTemplate: e.isTemplate,
            sortOrder: e.sortOrder,
          }))
        : DEFAULT_EDUCATION;

    const mappedExperience: ExperienceDTO[] =
      experience.length > 0
        ? experience.map((x) => ({
            id: x.id,
            title: x.title,
            organization: x.organization,
            period: x.period,
            type: x.type,
            description: x.description,
            highlights: x.highlights,
            isTemplate: x.isTemplate,
            sortOrder: x.sortOrder,
          }))
        : DEFAULT_EXPERIENCE;

    const mappedCertifications: CertificationDTO[] =
      certifications.length > 0
        ? certifications.map((c) => ({
            id: c.id,
            name: c.name,
            organization: c.organization,
            issueDate: c.issueDate,
            imageUrl: c.imageUrl,
            verifyUrl: c.verifyUrl,
            isTemplate: c.isTemplate,
            sortOrder: c.sortOrder,
          }))
        : DEFAULT_CERTIFICATIONS;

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
    console.error("[Portfolio Data] Falling back to defaults:", error);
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

export async function getProjectBySlug(slug: string): Promise<ProjectDTO | null> {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const p = await prisma.project.findUnique({ where: { slug } });
      if (p) {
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
      }
    } catch (error) {
      console.error("[Project lookup] DB error:", error);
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
}> {
  const prisma = getPrisma();
  if (!prisma) {
    return { messages: [], dbConfigured: false };
  }
  try {
    const rows = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return {
      dbConfigured: true,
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
    return { messages: [], dbConfigured: true };
  }
}

export async function getAdminStats() {
  const prisma = getPrisma();
  if (!prisma) {
    return {
      dbConfigured: false,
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
      projects,
      skills,
      education,
      experience,
      certifications,
      messages,
      unreadMessages,
    };
  } catch {
    return {
      dbConfigured: true,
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
