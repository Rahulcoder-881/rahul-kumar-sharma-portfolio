import type {
  CertificationDTO,
  EducationDTO,
  ExperienceDTO,
  ProfileDTO,
  ProjectDTO,
  ServiceItem,
  SkillDTO,
} from "@/types/portfolio";

export const ANIMATED_ROLES = [
  "Software Developer",
  "Problem Solver",
  "Programmer",
  "Technology Enthusiast",
] as const;

export const DEFAULT_PROFILE: ProfileDTO = {
  id: "default-profile",
  slug: "primary",
  fullName: "Rahul Kumar Sharma",
  brandLogo: "RAHUL.",
  professionalTitle: "Software Developer",
  headline: "Building Digital Experiences Through Code & Creativity.",
  shortIntro:
    "Hi, I'm Rahul Kumar Sharma, a Software Developer passionate about programming, technology and building innovative digital experiences.",
  heroDescription:
    "Passionate about building modern applications, solving problems and transforming creative ideas into functional digital experiences.",
  aboutDescription:
    "I'm Rahul Kumar Sharma, a passionate Software Developer who enjoys exploring modern technologies, solving programming problems and developing practical software solutions.\n\nI believe in continuous learning, writing clean code and improving my development skills through real-world projects.\n\nMy goal is to grow as a software developer and build meaningful digital products that solve real problems.",
  journeySummary:
    "My software development journey is centered on strengthening core programming fundamentals, practicing structured problem solving, and building practical real-world projects.",
  goalsSummary:
    "My goal is to grow as a software developer and build meaningful digital products that solve real problems through clean, maintainable code.",
  approachSummary:
    "I enjoy exploring modern technologies, breaking down programming problems into clear steps, writing clean code, and improving steadily through practical builds.",
  location: null,
  email: "kumarsharmarahul881@gmail.com",
  phone: "+91 8864030114",
  githubUrl: "https://github.com/Rahulcoder-881",
  linkedinUrl: "https://www.linkedin.com/in/rahul-sharma-k252206/",
  instagramUrl: "https://www.instagram.com/kumarsr078/",
  resumeUrl: "/resume/rahul-kumar-sharma-resume.pdf",
  profileImageUrl: null,
  isAvailable: false,
  availabilityLabel: "Available for Opportunities",
  experienceMode: "journey",
};

export const DEFAULT_SKILLS: SkillDTO[] = [
  {
    id: "skill-python",
    name: "Python",
    category: "PROGRAMMING_LANGUAGES",
    description: "Scripting, problem solving, automation, and application logic.",
    proficiency: null,
    iconKey: "terminal",
    isVisible: true,
    sortOrder: 1,
  },
  {
    id: "skill-c",
    name: "C",
    category: "PROGRAMMING_LANGUAGES",
    description: "Core programming fundamentals, memory concepts, and structured logic.",
    proficiency: null,
    iconKey: "cpu",
    isVisible: true,
    sortOrder: 2,
  },
  {
    id: "skill-cpp",
    name: "C++",
    category: "PROGRAMMING_LANGUAGES",
    description: "Object-oriented programming and algorithmic problem solving.",
    proficiency: null,
    iconKey: "braces",
    isVisible: true,
    sortOrder: 3,
  },
  {
    id: "skill-js",
    name: "JavaScript",
    category: "PROGRAMMING_LANGUAGES",
    description: "Modern ES6+ scripting for interactive web applications.",
    proficiency: null,
    iconKey: "code",
    isVisible: true,
    sortOrder: 4,
  },
  {
    id: "skill-ts",
    name: "TypeScript",
    category: "PROGRAMMING_LANGUAGES",
    description: "Type-safe application architecture for scalable web codebases.",
    proficiency: null,
    iconKey: "file-code",
    isVisible: true,
    sortOrder: 5,
  },
  {
    id: "skill-html",
    name: "HTML5",
    category: "FRONTEND_DEVELOPMENT",
    description: "Semantic, accessible markup for structured web interfaces.",
    proficiency: null,
    iconKey: "globe",
    isVisible: true,
    sortOrder: 6,
  },
  {
    id: "skill-css",
    name: "CSS3",
    category: "FRONTEND_DEVELOPMENT",
    description: "Responsive layouts, modern grid systems, and clean UI styling.",
    proficiency: null,
    iconKey: "palette",
    isVisible: true,
    sortOrder: 7,
  },
  {
    id: "skill-react",
    name: "React",
    category: "FRONTEND_DEVELOPMENT",
    description: "Reusable component architecture and declarative UI state.",
    proficiency: null,
    iconKey: "layers",
    isVisible: true,
    sortOrder: 8,
  },
  {
    id: "skill-nextjs",
    name: "Next.js",
    category: "FRONTEND_DEVELOPMENT",
    description: "App Router, server rendering, routing, and full-stack web apps.",
    proficiency: null,
    iconKey: "layout",
    isVisible: true,
    sortOrder: 9,
  },
  {
    id: "skill-node",
    name: "Node.js",
    category: "BACKEND_DEVELOPMENT",
    description: "Server-side JavaScript runtime for APIs and backend services.",
    proficiency: null,
    iconKey: "server",
    isVisible: true,
    sortOrder: 10,
  },
  {
    id: "skill-sql",
    name: "SQL",
    category: "DATABASES",
    description: "Structured querying, joins, filtering, and relational modeling.",
    proficiency: null,
    iconKey: "database",
    isVisible: true,
    sortOrder: 11,
  },
  {
    id: "skill-postgres",
    name: "PostgreSQL",
    category: "DATABASES",
    description: "Reliable relational data storage for modern production apps.",
    proficiency: null,
    iconKey: "hard-drive",
    isVisible: true,
    sortOrder: 12,
  },
  {
    id: "skill-git",
    name: "Git",
    category: "DEVELOPER_TOOLS",
    description: "Version control, branching workflows, and clean commit history.",
    proficiency: null,
    iconKey: "git-branch",
    isVisible: true,
    sortOrder: 13,
  },
  {
    id: "skill-github",
    name: "GitHub",
    category: "DEVELOPER_TOOLS",
    description: "Repository hosting, collaboration, and code review workflows.",
    proficiency: null,
    iconKey: "github",
    isVisible: true,
    sortOrder: 14,
  },
  {
    id: "skill-vscode",
    name: "VS Code",
    category: "DEVELOPER_TOOLS",
    description: "Daily development environment with debugging and productivity tools.",
    proficiency: null,
    iconKey: "wrench",
    isVisible: true,
    sortOrder: 15,
  },
  {
    id: "skill-problem-solving",
    name: "Problem Solving & Debugging",
    category: "OTHER_SKILLS",
    description: "Breaking down requirements, tracing bugs, and writing clean fixes.",
    proficiency: null,
    iconKey: "sparkles",
    isVisible: true,
    sortOrder: 16,
  },
];

export const DEFAULT_PROJECTS: ProjectDTO[] = [
  {
    id: "proj-eduequity-india",
    slug: "eduequity-india",
    title: "EduEquity India",
    shortDescription:
      "Interactive full-stack education-equity platform bringing India's education indicators, open-access research, state disparities, case studies, and 407 government institutions into one accessible web app.",
    fullDescription:
      "EduEquity India is an interactive full-stack platform focused on India's education equity indicators (UDISE+ 2024-25, NFHS-5, ASER 2024, NEP 2020).\n\nIt brings together demographic dropout comparisons, an open-access research library indexed via OpenAlex, 25 post-independence policy case studies spanning 1947-2026, interactive Indian state-level maps, a searchable directory of 407 government colleges and universities (with Cmd+K / Ctrl+K quick search), and 24 major national entrance exams.",
    category: "WEB_DEVELOPMENT",
    techStack: ["TypeScript", "React", "HTML5", "CSS3", "OpenAlex API", "Vercel"],
    features: [
      "Education indicators dashboard referencing UDISE+ 2024-25, NFHS-5, ASER 2024, and NEP 2020",
      "Open-access library of 18 peer-reviewed studies via OpenAlex with APA citation copy",
      "25 post-independence case studies (1947-2026) and interactive Indian state-level maps",
      "Searchable directory of 407 government colleges & 24 national entrance exams (Cmd+K)",
    ],
    thumbnailUrl: "/images/project-eduequity.jpg",
    githubUrl: "https://github.com/Rahulcoder-881/eduequity-india",
    liveUrl: "https://eduequity-india.vercel.app",
    isFeatured: true,
    isTemplate: false,
    sortOrder: 1,
  },
  {
    id: "proj-nyayavault",
    slug: "nyayavault-sih-2026",
    title: "NyayaVault (SIH MVP 2026)",
    shortDescription:
      "Zero-trust cryptographic digital custody system for legal and investigation documents, conforming to Bharatiya Sakshya Adhiniyam (BSA) 2023 (§63) with SHA-256 Merkle proofs.",
    fullDescription:
      "NyayaVault (न्यायवॉल्ट) is a Smart India Hackathon MVP 2026 prototype delivering mathematical proof of authenticity for FIRs, seizure memos, forensic reports, and witness depositions under Bharatiya Sakshya Adhiniyam (BSA) 2023 (§63).\n\nIt features in-browser Web Crypto SHA-256 hashing, officer HMAC signatures, hierarchical Merkle DAG integrity proofs, tamper-attack simulation with self-healing inspection, automated Section 63 electronic certificate generation, zero-width steganographic watermarking, a 6-tab institutional workspace, and a low-power Eco-Mode that pauses Three.js rendering.",
    category: "BACKEND",
    techStack: ["TypeScript", "Python", "React 19", "Three.js", "Solidity", "SHA-256"],
    features: [
      "FIPS 180-4 SHA-256 ingestion hashing with HMAC officer signatures",
      "Merkle DAG audit path verification & interactive tamper simulation",
      "Automated BSA 2023 §63 electronic verification certificate generator",
      "Zero-width steganographic watermarking & low-power Eco-Mode (0% GPU idle)",
    ],
    thumbnailUrl: "/images/project-nyayavault.png",
    githubUrl: "https://github.com/Rahulcoder-881/sih-mvp-2026",
    liveUrl: "https://rahulcoder-881.github.io/sih-mvp-2026/",
    isFeatured: true,
    isTemplate: false,
    sortOrder: 2,
  },
  {
    id: "proj-tracker-growth",
    slug: "tracker-growth",
    title: "Tracker Growth",
    shortDescription:
      "Offline-ready daily productivity, habit streak tracking, deep work focus timer, OKR execution board, and multi-model Gemini AI assistant platform.",
    fullDescription:
      "Tracker Growth unites daily task checkpoints, recurring habits with streak counters and 7-day heatmaps, acoustic deep work Pomodoro timers (Web Audio API ambience), and quarterly OKR milestones inside a distraction-free workspace.\n\nIt supports offline-first browser persistence, Firebase Auth & Firestore cloud sync, multi-model Gemini AI reasoning with Google Search citations, 1-click task extraction from chat, CSV/JSON workspace export, and installable PWA / Android APK distribution.",
    category: "WEB_DEVELOPMENT",
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "Firebase", "Gemini API", "Express"],
    features: [
      "Daily execution board with subtasks, domain filters & horizontal date scroller",
      "Habit tracker with streak velocity & 7-day completion heatmap",
      "Deep Work focus timer with built-in Web Audio ambient sound synthesis",
      "Offline-first PWA, Android APK export, Firebase sync & CSV/JSON portability",
    ],
    thumbnailUrl: "/images/project-web-platform.jpg",
    githubUrl: "https://github.com/Rahulcoder-881/Tracker",
    liveUrl: "https://tracker-amber-rho.vercel.app",
    isFeatured: true,
    isTemplate: false,
    sortOrder: 3,
  },
  {
    id: "proj-polar-command",
    slug: "polar-command",
    title: "Polar Command (SIH26060)",
    shortDescription:
      "Antarctic Operational Digital Twin and Mission Control platform engineered for remote monitoring, decision support, and logistics of India's Maitri & Bharati stations.",
    fullDescription:
      "Polar Command (Smart India Hackathon Problem Statement SIH26060) is a deterministic, cross-domain Operational Digital Twin and Mission Control dashboard for monitoring India's Antarctic research stations — Maitri Station and Bharati Station.\n\nDeployed on Vercel with Next.js and TypeScript, it streamlines telemetry views, operational navigation hubs, and predictive decision support workflows backed by automated Vitest checks.",
    category: "FRONTEND",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest", "Vercel"],
    features: [
      "Operational Digital Twin & Mission Control UI for Maitri & Bharati stations",
      "Streamlined dashboard home view with dedicated /nav hub & compact dropdown nav",
      "Cross-domain telemetry monitoring and logistics decision-support workflows",
      "Deployed on Vercel with automated Vitest verification suite",
    ],
    thumbnailUrl: "/images/project-backend-api.jpg",
    githubUrl: "https://github.com/Dharamveer2006/polar-command",
    liveUrl: "https://polar-command-five.vercel.app",
    isFeatured: true,
    isTemplate: false,
    sortOrder: 4,
  },
  {
    id: "proj-developer-portfolio",
    slug: "rahul-kumar-sharma-portfolio",
    title: "Personal Developer Portfolio",
    shortDescription:
      "Full-stack personal software developer portfolio featuring dark/light themes, Prisma + Supabase PostgreSQL CMS, secure Admin Dashboard, Resend email, and Upstash Redis rate limiting.",
    fullDescription:
      "Designed and developed from scratch for Rahul Kumar Sharma using Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.\n\nIncludes a complete backend architecture with Supabase PostgreSQL via Prisma ORM, baseline SQL migrations, bcryptjs + jose HS256 JWT admin authentication, CSRF Origin protection, Upstash Redis distributed rate limiting, structured secret-redacting logging, Resend email notifications, Zod validation, and dynamic Open Graph / sitemap / JSON-LD SEO.",
    category: "FRONTEND",
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Resend"],
    features: [
      "Premium obsidian, violet & electric-blue design system with Dark/Light mode",
      "Protected Admin Dashboard with full CRUD over profile, projects, skills & messages",
      "Zod validation, CSRF guard, CSP headers & Upstash Redis distributed rate limiting",
      "Dynamic Open Graph image, XML sitemap, robots.txt & Person JSON-LD schema",
    ],
    thumbnailUrl: "/images/project-frontend-ui.jpg",
    githubUrl: "https://github.com/Rahulcoder-881/rahul-kumar-sharma-portfolio",
    liveUrl: null,
    isFeatured: false,
    isTemplate: false,
    sortOrder: 5,
  },
];

export const DEFAULT_EDUCATION: EducationDTO[] = [
  {
    id: "edu-template-1",
    institution: "[ADD YOUR INSTITUTION NAME]",
    degree: "[ADD YOUR DEGREE OR QUALIFICATION]",
    course: "[ADD YOUR MAJOR / COURSE]",
    academicYear: "[ADD START YEAR – END YEAR]",
    coursework: [
      "[ADD RELEVANT COURSEWORK 1]",
      "[ADD RELEVANT COURSEWORK 2]",
      "[ADD RELEVANT COURSEWORK 3]",
    ],
    achievements: ["[ADD GENUINE ACADEMIC ACHIEVEMENT IF APPLICABLE]"],
    isTemplate: true,
    sortOrder: 1,
  },
];

export const DEFAULT_EXPERIENCE: ExperienceDTO[] = [
  {
    id: "exp-journey-1",
    title: "Strengthening Programming Foundations",
    organization: "Self-Directed Learning",
    period: "Ongoing",
    type: "LEARNING",
    description:
      "Focusing on core programming concepts, clean code principles, and structured problem solving across languages and practical exercises.",
    highlights: [
      "Writing readable, modular code with attention to edge cases",
      "Practicing logical breakdown of real-world software requirements",
      "Updating this timeline as new milestones and projects are completed",
    ],
    isTemplate: true,
    sortOrder: 1,
  },
  {
    id: "exp-journey-2",
    title: "Building Practical Web & Software Projects",
    organization: "Personal Portfolio & Practice",
    period: "Ongoing",
    type: "LEARNING",
    description:
      "Applying frontend, backend, and database concepts through hands-on project builds—turning ideas into working digital experiences.",
    highlights: [
      "Exploring full-stack architecture with modern frameworks",
      "Learning version control workflows using Git and GitHub",
      "Focusing on responsive interfaces and maintainable backend code",
    ],
    isTemplate: true,
    sortOrder: 2,
  },
];

export const DEFAULT_CERTIFICATIONS: CertificationDTO[] = [
  {
    id: "cert-template-1",
    name: "[ADD YOUR CERTIFICATE OR ACHIEVEMENT NAME]",
    organization: "[ADD ISSUING ORGANIZATION]",
    issueDate: "[ADD ISSUE DATE]",
    imageUrl: null,
    verifyUrl: null,
    isTemplate: true,
    sortOrder: 1,
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "srv-website",
    title: "Website Development",
    description:
      "Modern, structured websites built with clean architecture, strong accessibility, and smooth performance.",
    iconKey: "globe",
    tags: ["Next.js", "SEO", "Performance"],
  },
  {
    id: "srv-frontend",
    title: "Frontend Development",
    description:
      "Interactive, pixel-conscious user interfaces using reusable components and modern styling workflows.",
    iconKey: "layout",
    tags: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "srv-backend",
    title: "Backend Development",
    description:
      "Validated APIs, secure server-side logic, and structured relational database integration.",
    iconKey: "server",
    tags: ["Node.js", "PostgreSQL", "Validation"],
  },
  {
    id: "srv-software",
    title: "Software Development",
    description:
      "Practical software solutions designed around clear requirements, maintainability, and clean code.",
    iconKey: "code",
    tags: ["Clean Code", "Architecture", "Testing"],
  },
  {
    id: "srv-responsive",
    title: "Responsive Web Design",
    description:
      "Mobile-first layouts engineered to adapt cleanly across desktop, laptop, tablet, and mobile screens.",
    iconKey: "smartphone",
    tags: ["Mobile-First", "UI/UX", "Accessibility"],
  },
  {
    id: "srv-python",
    title: "Python Development",
    description:
      "Clean Python scripts, automation utilities, and structured logic tailored to practical workflows.",
    iconKey: "terminal",
    tags: ["Python", "Scripting", "Automation"],
  },
];
