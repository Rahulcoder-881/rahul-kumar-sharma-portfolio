import { z } from "zod";

const optionalUrlSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val) => (val && val.length > 0 ? val : null))
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith("[") && val.endsWith("]")) return true;
      if (val.startsWith("/") && !val.startsWith("//")) return true;
      try {
        const u = new URL(val);
        return u.protocol === "https:" || u.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "URL must start with https://, http://, or /" }
  );

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(150, "Subject must be under 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(4000, "Message must be under 4000 characters."),
  website: z.string().optional().default(""),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid admin email address."),
  password: z.string().min(6, "Password is required.").max(200),
});

export const profileSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  brandLogo: z.string().trim().min(1).max(30),
  professionalTitle: z.string().trim().min(2).max(100),
  headline: z.string().trim().min(5).max(200),
  shortIntro: z.string().trim().min(10).max(800),
  heroDescription: z.string().trim().min(10).max(600),
  aboutDescription: z.string().trim().min(10).max(2000),
  journeySummary: z.string().trim().min(10).max(2000),
  goalsSummary: z.string().trim().min(10).max(2000),
  approachSummary: z.string().trim().min(10).max(2000),
  location: z.string().trim().max(160).optional().nullable(),
  email: z.string().trim().max(160).optional().nullable(),
  githubUrl: optionalUrlSchema,
  linkedinUrl: optionalUrlSchema,
  resumeUrl: optionalUrlSchema,
  profileImageUrl: optionalUrlSchema,
  isAvailable: z.boolean().default(false),
  availabilityLabel: z.string().trim().min(2).max(80).default("Available for Opportunities"),
  experienceMode: z.enum(["journey", "experience"]).default("journey"),
});

export const projectSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2, "Title is required.").max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens."),
  shortDescription: z.string().trim().min(10).max(400),
  fullDescription: z.string().trim().min(20).max(6000),
  category: z.enum(["WEB_DEVELOPMENT", "PYTHON", "FRONTEND", "BACKEND"]),
  techStack: z.array(z.string().trim().min(1).max(50)).max(20),
  features: z.array(z.string().trim().min(1).max(240)).max(20),
  thumbnailUrl: optionalUrlSchema,
  githubUrl: optionalUrlSchema,
  liveUrl: optionalUrlSchema,
  isFeatured: z.boolean().default(false),
  isTemplate: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const skillSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "Skill name is required.").max(60),
  category: z.enum([
    "PROGRAMMING_LANGUAGES",
    "FRONTEND_DEVELOPMENT",
    "BACKEND_DEVELOPMENT",
    "DATABASES",
    "DEVELOPER_TOOLS",
    "OTHER_SKILLS",
  ]),
  description: z.string().trim().min(3).max(240),
  proficiency: z.string().trim().max(40).optional().nullable(),
  iconKey: z.string().trim().max(40).default("code"),
  isVisible: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const educationSchema = z.object({
  id: z.string().optional(),
  institution: z.string().trim().min(2).max(160),
  degree: z.string().trim().min(2).max(140),
  course: z.string().trim().max(140).optional().nullable(),
  academicYear: z.string().trim().min(2).max(80),
  coursework: z.array(z.string().trim().min(1).max(100)).max(20),
  achievements: z.array(z.string().trim().min(1).max(200)).max(20),
  isTemplate: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const experienceSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2).max(140),
  organization: z.string().trim().max(140).optional().nullable(),
  period: z.string().trim().min(2).max(80),
  type: z.enum(["LEARNING", "INTERNSHIP", "FREELANCE", "WORK", "CONTRIBUTION"]),
  description: z.string().trim().min(10).max(2000),
  highlights: z.array(z.string().trim().min(1).max(240)).max(20),
  isTemplate: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const certificationSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(160),
  organization: z.string().trim().min(2).max(160),
  issueDate: z.string().trim().min(2).max(60),
  imageUrl: optionalUrlSchema,
  verifyUrl: optionalUrlSchema,
  isTemplate: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const messageStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["UNREAD", "READ", "SPAM"]),
});
