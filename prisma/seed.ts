import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCE,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
} from "../src/config/portfolio-defaults";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Rahul Kumar Sharma portfolio database...");

  const profileData = {
    fullName: DEFAULT_PROFILE.fullName,
    brandLogo: DEFAULT_PROFILE.brandLogo,
    professionalTitle: DEFAULT_PROFILE.professionalTitle,
    headline: DEFAULT_PROFILE.headline,
    shortIntro: DEFAULT_PROFILE.shortIntro,
    heroDescription: DEFAULT_PROFILE.heroDescription,
    aboutDescription: DEFAULT_PROFILE.aboutDescription,
    journeySummary: DEFAULT_PROFILE.journeySummary,
    goalsSummary: DEFAULT_PROFILE.goalsSummary,
    approachSummary: DEFAULT_PROFILE.approachSummary,
    location: DEFAULT_PROFILE.location,
    email: DEFAULT_PROFILE.email,
    phone: DEFAULT_PROFILE.phone,
    githubUrl: DEFAULT_PROFILE.githubUrl,
    linkedinUrl: DEFAULT_PROFILE.linkedinUrl,
    instagramUrl: DEFAULT_PROFILE.instagramUrl,
    resumeUrl: DEFAULT_PROFILE.resumeUrl,
    profileImageUrl: DEFAULT_PROFILE.profileImageUrl,
    isAvailable: DEFAULT_PROFILE.isAvailable,
    availabilityLabel: DEFAULT_PROFILE.availabilityLabel,
    experienceMode: DEFAULT_PROFILE.experienceMode,
  };

  await prisma.profile.upsert({
    where: { slug: "primary" },
    update: profileData,
    create: {
      slug: DEFAULT_PROFILE.slug,
      ...profileData,
    },
  });

  for (const project of DEFAULT_PROJECTS) {
    const projectData = {
      title: project.title,
      shortDescription: project.shortDescription,
      fullDescription: project.fullDescription,
      category: project.category,
      techStack: project.techStack,
      features: project.features,
      thumbnailUrl: project.thumbnailUrl,
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl,
      isFeatured: project.isFeatured,
      isTemplate: project.isTemplate,
      sortOrder: project.sortOrder,
    };
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: projectData,
      create: {
        slug: project.slug,
        ...projectData,
      },
    });
  }

  for (const skill of DEFAULT_SKILLS) {
    await prisma.skill.upsert({
      where: { name: skill.name },
      update: {},
      create: {
        name: skill.name,
        category: skill.category,
        description: skill.description,
        proficiency: skill.proficiency,
        iconKey: skill.iconKey,
        isVisible: skill.isVisible,
        sortOrder: skill.sortOrder,
      },
    });
  }

  const existingEdu = await prisma.education.count();
  if (existingEdu === 0) {
    for (const edu of DEFAULT_EDUCATION) {
      await prisma.education.create({
        data: {
          institution: edu.institution,
          degree: edu.degree,
          course: edu.course,
          academicYear: edu.academicYear,
          coursework: edu.coursework,
          achievements: edu.achievements,
          isTemplate: edu.isTemplate,
          sortOrder: edu.sortOrder,
        },
      });
    }
  }

  const existingExp = await prisma.experience.count();
  if (existingExp === 0) {
    for (const exp of DEFAULT_EXPERIENCE) {
      await prisma.experience.create({
        data: {
          title: exp.title,
          organization: exp.organization,
          period: exp.period,
          type: exp.type,
          description: exp.description,
          highlights: exp.highlights,
          isTemplate: exp.isTemplate,
          sortOrder: exp.sortOrder,
        },
      });
    }
  }

  const existingCerts = await prisma.certification.count();
  if (existingCerts === 0) {
    for (const cert of DEFAULT_CERTIFICATIONS) {
      await prisma.certification.create({
        data: {
          name: cert.name,
          organization: cert.organization,
          issueDate: cert.issueDate,
          imageUrl: cert.imageUrl,
          verifyUrl: cert.verifyUrl,
          isTemplate: cert.isTemplate,
          sortOrder: cert.sortOrder,
        },
      });
    }
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();

  if (adminEmail && adminPassword) {
    if (adminPassword.length < 10) {
      throw new Error("ADMIN_PASSWORD must be at least 10 characters long.");
    }
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: { passwordHash },
      create: {
        email: adminEmail,
        name: "Rahul Kumar Sharma",
        passwordHash,
        role: "ADMIN",
      },
    });
    console.log(`Admin account configured for ${adminEmail}`);
  } else {
    console.log(
      "Skipping admin user creation (set ADMIN_EMAIL and ADMIN_PASSWORD in .env to bootstrap admin access)."
    );
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
