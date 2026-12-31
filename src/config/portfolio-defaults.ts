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
    id: "proj-sample-web",
    slug: "sample-fullstack-web-platform",
    title: "Full-Stack Web Platform (Editable Sample)",
    shortDescription:
      "Replace this entry in the Admin Dashboard or config with your own full-stack web application details, screenshots, and real links.",
    fullDescription:
      "This is an editable placeholder project entry demonstrating the full project detail page layout, technical architecture breakdown, feature list, and link handling. Update this record from the secure Admin Dashboard (or Prisma seed) with your real project overview, problem statement, implementation details, and verified repository/deployment URLs.",
    category: "WEB_DEVELOPMENT",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    features: [
      "Editable placeholder — replace with real project features",
      "Responsive layout structured for desktop, tablet, and mobile",
      "Dedicated details page with technology breakdown",
      "Ready for verified GitHub repository and live demo URLs",
    ],
    thumbnailUrl: "/images/project-web-platform.jpg",
    githubUrl: null,
    liveUrl: null,
    isFeatured: true,
    isTemplate: true,
    sortOrder: 1,
  },
  {
    id: "proj-sample-python",
    slug: "sample-python-automation-suite",
    title: "Python Automation Tool (Editable Sample)",
    shortDescription:
      "Placeholder entry for a Python scripting, utility, or automation project. Edit with your actual implementation and documentation link.",
    fullDescription:
      "This editable sample showcases how Python projects are presented in the portfolio grid and detail view. Replace the description, tech stack, key features, and links once your real Python project is ready to publish.",
    category: "PYTHON",
    techStack: ["Python", "CLI", "SQL", "Automation"],
    features: [
      "Editable placeholder — add your script workflow highlights",
      "Clear categorization for Python project filtering",
      "Designed to link directly to your real repository",
    ],
    thumbnailUrl: "/images/project-python-tool.jpg",
    githubUrl: null,
    liveUrl: null,
    isFeatured: true,
    isTemplate: true,
    sortOrder: 2,
  },
  {
    id: "proj-sample-frontend",
    slug: "sample-responsive-ui-system",
    title: "Responsive Frontend Interface (Editable Sample)",
    shortDescription:
      "Placeholder entry for a frontend UI/UX or React application. Customize via Admin Dashboard with your real work.",
    fullDescription:
      "Use this editable template to document a React, Next.js, or HTML/CSS frontend build. Highlight accessibility choices, responsive layout decisions, and interactive user experiences without adding fabricated metrics.",
    category: "FRONTEND",
    techStack: ["React", "TypeScript", "HTML5", "CSS3"],
    features: [
      "Editable placeholder — describe your UI components and layout",
      "Mobile-first responsive design presentation",
      "Category-filtered showcase card with smooth hover zoom",
    ],
    thumbnailUrl: "/images/project-frontend-ui.jpg",
    githubUrl: null,
    liveUrl: null,
    isFeatured: false,
    isTemplate: true,
    sortOrder: 3,
  },
  {
    id: "proj-sample-backend",
    slug: "sample-backend-api-service",
    title: "Backend API & Database Service (Editable Sample)",
    shortDescription:
      "Placeholder entry for a REST API, authentication, or PostgreSQL backend project. Update with real endpoints and docs.",
    fullDescription:
      "This editable sample highlights backend engineering work such as API design, validation, relational schema modeling, and secure server-side logic. Replace this placeholder with your real project details.",
    category: "BACKEND",
    techStack: ["Node.js", "TypeScript", "PostgreSQL", "REST API"],
    features: [
      "Editable placeholder — document schema & API endpoints",
      "Structured security and validation summary",
      "Supports real repository and API documentation URLs",
    ],
    thumbnailUrl: "/images/project-backend-api.jpg",
    githubUrl: null,
    liveUrl: null,
    isFeatured: true,
    isTemplate: true,
    sortOrder: 4,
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
