export type ProjectCategoryValue =
  | "WEB_DEVELOPMENT"
  | "PYTHON"
  | "FRONTEND"
  | "BACKEND";

export type SkillCategoryValue =
  | "PROGRAMMING_LANGUAGES"
  | "FRONTEND_DEVELOPMENT"
  | "BACKEND_DEVELOPMENT"
  | "DATABASES"
  | "DEVELOPER_TOOLS"
  | "OTHER_SKILLS";

export type ExperienceTypeValue =
  | "LEARNING"
  | "INTERNSHIP"
  | "FREELANCE"
  | "WORK"
  | "CONTRIBUTION";

export type MessageStatusValue = "UNREAD" | "READ" | "SPAM";

export interface ProfileDTO {
  id: string;
  slug: string;
  fullName: string;
  brandLogo: string;
  professionalTitle: string;
  headline: string;
  shortIntro: string;
  heroDescription: string;
  aboutDescription: string;
  journeySummary: string;
  goalsSummary: string;
  approachSummary: string;
  location: string | null;
  email: string | null;
  phone: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  instagramUrl: string | null;
  googleSkillsUrl: string | null;
  resumeUrl: string | null;
  profileImageUrl: string | null;
  isAvailable: boolean;
  availabilityLabel: string;
  experienceMode: string;
}

export interface ProjectDTO {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategoryValue;
  techStack: string[];
  features: string[];
  thumbnailUrl: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
  isFeatured: boolean;
  isTemplate: boolean;
  sortOrder: number;
  createdAt?: string;
}

export interface SkillDTO {
  id: string;
  name: string;
  category: SkillCategoryValue;
  description: string;
  proficiency: string | null;
  iconKey: string;
  isVisible: boolean;
  sortOrder: number;
}

export interface EducationDTO {
  id: string;
  institution: string;
  degree: string;
  course: string | null;
  academicYear: string;
  coursework: string[];
  achievements: string[];
  isTemplate: boolean;
  sortOrder: number;
}

export interface ExperienceDTO {
  id: string;
  title: string;
  organization: string | null;
  period: string;
  type: ExperienceTypeValue;
  description: string;
  highlights: string[];
  isTemplate: boolean;
  sortOrder: number;
}

export interface CertificationDTO {
  id: string;
  name: string;
  organization: string;
  issueDate: string;
  imageUrl: string | null;
  verifyUrl: string | null;
  isTemplate: boolean;
  sortOrder: number;
}

export interface ContactMessageDTO {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatusValue;
  emailSent: boolean;
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconKey: string;
  tags: string[];
}

export interface PortfolioBundle {
  profile: ProfileDTO;
  projects: ProjectDTO[];
  skills: SkillDTO[];
  education: EducationDTO[];
  experience: ExperienceDTO[];
  certifications: CertificationDTO[];
  services: ServiceItem[];
  source: "database" | "defaults";
  dbConfigured: boolean;
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategoryValue, string> = {
  WEB_DEVELOPMENT: "Web Development",
  PYTHON: "Python",
  FRONTEND: "Frontend",
  BACKEND: "Backend",
};

export const SKILL_CATEGORY_LABELS: Record<SkillCategoryValue, string> = {
  PROGRAMMING_LANGUAGES: "Programming Languages",
  FRONTEND_DEVELOPMENT: "Frontend Development",
  BACKEND_DEVELOPMENT: "Backend Development",
  DATABASES: "Databases",
  DEVELOPER_TOOLS: "Developer Tools",
  OTHER_SKILLS: "Other Technical Skills",
};

export const EXPERIENCE_TYPE_LABELS: Record<ExperienceTypeValue, string> = {
  LEARNING: "Learning Milestone",
  INTERNSHIP: "Internship",
  FREELANCE: "Freelance",
  WORK: "Experience",
  CONTRIBUTION: "Contribution",
};
