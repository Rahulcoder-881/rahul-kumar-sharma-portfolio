<div align="center">

# RAHUL KUMAR SHARMA
### Software Developer · Full-Stack Web Portfolio

**Building Digital Experiences Through Code & Creativity.**

[![Next.js](https://img.shields.io/badge/Next.js-15.5-08090F?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1-08090F?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-08090F?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-08090F?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.19-08090F?style=for-the-badge&logo=prisma&logoColor=8B5CF6)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/Supabase-PostgreSQL-08090F?style=for-the-badge&logo=postgresql&logoColor=3B82F6)](https://supabase.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-08090F?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

[![Live Demo](https://img.shields.io/badge/Live_Portfolio-rahul--kumar--sharma--portfolio.vercel.app-8B5CF6?style=for-the-badge&logo=vercel&logoColor=white)](https://rahul-kumar-sharma-portfolio.vercel.app)

[Live Portfolio](https://rahul-kumar-sharma-portfolio.vercel.app) ·
[GitHub](https://github.com/Rahulcoder-881) ·
[LinkedIn](https://www.linkedin.com/in/rahul-sharma-k252206/) ·
[Instagram](https://www.instagram.com/kumarsr078/) ·
[Google Skills](https://www.skills.google/public_profiles/2faa67b6-10c9-4d49-93cb-4b8d7cebcb93) ·
[Credly](https://www.credly.com/users/rahul-kumar-sharma.67c83448)

</div>

---

## Overview

Personal software developer portfolio for **Rahul Kumar Sharma**, crafted with a dark-first obsidian (`#08090F`), violet (`#8B5CF6`), and electric-blue (`#3B82F6`) design system. Built on a production-ready **Next.js 15 App Router** architecture with **Prisma + Supabase PostgreSQL**, **secure Admin CMS**, **Resend email delivery**, **Upstash Redis distributed rate limiting**, and verified **Credly & Google Skills** credential integration.

> **Authenticity First:** Every project, badge, contact link, portrait, and education entry in this portfolio is real and verified — zero fabricated jobs, CGPA, marks, or fake URLs.

---

## Key Highlights

- **Premium Dark/Light Design System** — Obsidian canvas (`#08090F` / `#10121C` / `#151827`), violet-to-blue specular highlights, glassmorphism sticky navbar with live scroll progress hairline, subtle Framer Motion choreography (respecting `prefers-reduced-motion`), and full Light mode toggle.
- **Complete Portfolio Experience**
  - **Hero** with animated developer titles, real portrait (`public/images/profile.jpg`), CTAs, and social links
  - **About Me** with personal narrative, goals, learning journey, programming interests, and 3 core pillars
  - **Technical Skills** grouped into 6 filterable categories with animated glass filter dock (no arbitrary percentage bars)
  - **Featured Projects** spotlight grid with real screenshots, interactive category filters, live & GitHub links, and dedicated `/projects/[slug]` detail pages
  - **Education** featuring **Shyam Lal College, University of Delhi** (`B.Sc. Physical Science with Computer Science`, `2025 – 2028 | Currently Pursuing`) with official logo & campus photo
  - **My Learning Journey**, **Services (*What I Can Build*)**, and **Resume** (custom ATS-friendly 1-page PDF with 16 clickable links)
  - **Certifications & Skill Badges** showcasing **9 verified Google Cloud badges** (7 matched with Credly verification links + 2 Google Skills Arcade milestones) plus live profile buttons
  - **Let's Connect** with clickable email (`mailto:`), phone (`tel:`), GitHub, LinkedIn, Instagram, and a validated contact form
- **Protected Admin Dashboard (`/admin`)**
  - Full CRUD over Profile, Projects, Skills (including hidden items), Education, Experience, Certifications, and Contact Messages
  - One-click **Sync Credly** badge importer (`POST /api/credly/sync`) with SSRF protection & duplicate prevention
- **Enterprise-Grade Security & Observability**
  - `bcryptjs` password hashing (cost 12) + constant-work dummy compare (anti-enumeration)
  - `jose` HS256 signed `HttpOnly`, `SameSite=Lax`, protocol-aware `Secure` JWT cookies with `issuer` / `audience` verification
  - Double-layer protection: Edge middleware + server-side `requireAdmin()` / `assertAdminApi()` checks
  - Upstash Redis REST distributed rate limiting (with bounded in-memory fallback)
  - CSRF `Origin` validation, `413` body-size caps, CRLF/null-byte Zod input guards, honeypot spam defense
  - Strict `Content-Security-Policy`, `HSTS`, `COOP`, `CORP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Powered-By` disabled
  - Structured JSON server logger with automatic redaction of secrets/tokens/emails + `X-Request-Id` tracing
- **SEO & Accessibility**
  - Dynamic metadata, Edge Open Graph image (`/opengraph-image`), XML sitemap (`/sitemap.xml`), `robots.txt`, SVG favicon, `Person` JSON-LD schema, skip-to-content link, `aria-current`, `aria-controls`, custom `loading.tsx`, `not-found.tsx`, `error.tsx`, and `global-error.tsx`.

---

## Featured Projects

| Project | Category | Repository | Live Demo |
| --- | --- | --- | --- |
| **EduEquity India** | Web Development | [GitHub](https://github.com/Rahulcoder-881/eduequity-india) | [eduequity-india.vercel.app](https://eduequity-india.vercel.app) |
| **NyayaVault (SIH MVP 2026)** | Backend | [GitHub](https://github.com/Rahulcoder-881/sih-mvp-2026) | [Live Preview](https://rahulcoder-881.github.io/sih-mvp-2026/) |
| **Tracker Growth** | Web Development | [GitHub](https://github.com/Rahulcoder-881/Tracker) | [tracker-amber-rho.vercel.app](https://tracker-amber-rho.vercel.app) |
| **Polar Command (SIH26060)** | Frontend | [GitHub](https://github.com/Dharamveer2006/polar-command) | [polar-command-five.vercel.app](https://polar-command-five.vercel.app) |
| **Personal Developer Portfolio** | Frontend | [GitHub](https://github.com/Rahulcoder-881/rahul-kumar-sharma-portfolio) | [rahul-kumar-sharma-portfolio.vercel.app](https://rahul-kumar-sharma-portfolio.vercel.app) |

---

## Education

- **Shyam Lal College, University of Delhi**
- **Bachelor of Science (B.Sc.)** — Physical Science with Computer Science
- **Batch:** 2025 – 2028 | *Currently Pursuing*

---

## Verified Credentials

- **9 Google Cloud / Google Skills Badges** ([View Google Skills Profile](https://www.skills.google/public_profiles/2faa67b6-10c9-4d49-93cb-4b8d7cebcb93))
- **7 Credly-Verified Skill Badges** ([View Credly Profile](https://www.credly.com/users/rahul-kumar-sharma.67c83448))
  - Basics of Google Cloud Compute · Google AI Studio Prototypes · Kubernetes on Google Cloud · Speech & Language Pre-trained APIs · Analyze Speech & Language with Google APIs · Develop Your Google Cloud Network · Event-Driven Messaging & Automation Workflows · Arcade Voyage · Arcade Base Camp October 2026

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, `next-themes`, `sonner` |
| **Backend** | Next.js Route Handlers, Server Actions, Zod validation, `bcryptjs`, `jose` JWT |
| **Database** | Supabase PostgreSQL, Prisma ORM v6 (with committed SQL migrations) |
| **Services** | Resend (email), Upstash Redis (rate limiting), Credly public API, Vercel (hosting) |

---

## API Routes

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/health` | `GET` | Non-sensitive health & integration readiness (DB ping, Resend, auth, rate-limit backend) |
| `/api/contact` | `POST` | Validated, CSRF-protected, rate-limited, honeypot-guarded contact submission + Resend email |
| `/api/auth/login` | `POST` | Admin authentication issuing HS256 signed `HttpOnly` JWT cookie |
| `/api/auth/logout` | `POST` | CSRF-protected session clearing |
| `/api/auth/me` | `GET` | Authenticated admin session lookup |
| `/api/credly/sync` | `POST` | Admin-only, SSRF-safe Credly public badge importer & deduplicator |

---

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
```

Generate a secure `SESSION_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 3. Database Setup (Supabase PostgreSQL)
```bash
npm run db:generate
npm run db:migrate:deploy   # applies prisma/migrations/*
npm run db:seed             # seeds profile, 5 projects, education, 9 badges & optional admin user
```

### 4. Run Dev Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Zero-config preview:** Even before connecting Supabase/Resend/Upstash, the public portfolio renders cleanly using verified defaults from `src/config/portfolio-defaults.ts`, while `/api/contact` and `/admin/login` honestly report unconfigured environment requirements.

---

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata, sitemap, robots, and JSON-LD |
| `DATABASE_URL` | For DB/CMS | Supabase PostgreSQL transaction pooler URL (`?pgbouncer=true`) |
| `DIRECT_URL` | For migrations | Supabase PostgreSQL direct URL (port 5432) |
| `SESSION_SECRET` | For Admin | Random string (minimum 32 characters) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | For `db:seed` | Bootstraps the `AdminUser` record (never commit!) |
| `RESEND_API_KEY` | For email | Resend API key for contact notifications |
| `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL` | For email | Sender & recipient addresses |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Recommended | Persistent distributed rate limiting on Vercel |
| `CREDLY_USERNAME` | Optional | Public Credly handle/URL for auto-syncing badges |
| `GOOGLE_SKILLS_URL` | Optional | Override Google Skills public profile URL |

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run typecheck` | Run TypeScript type check (`tsc --noEmit`) |
| `npm run lint` | Run ESLint |
| `npm run build` | Generate Prisma Client and build production bundle |
| `npm run start` | Start production server |
| `npm run db:generate` | Regenerate Prisma Client |
| `npm run db:migrate:deploy` | Apply committed SQL migrations (production / CI) |
| `npm run db:status` | Inspect migration status |
| `npm run db:seed` | Idempotently seed real profile, projects, education & badges |

---

## Project Structure

```text
prisma/
  migrations/             # Baseline + incremental PostgreSQL SQL migrations
  schema.prisma           # 8 normalized models & enums
  seed.ts                 # Idempotent seed + env-based admin bootstrap
public/
  images/
    badges/               # 9 locally hosted Google Cloud / Google Skills badge PNGs
    profile-rahul.jpg     # Professional headshot portrait
    slc-logo.svg          # Official Shyam Lal College logo
    slc-campus.webp       # Official Shyam Lal College campus photo
    project-*.jpg/png     # Real project screenshots & artwork
  resume/
    rahul-kumar-sharma-resume.pdf  # 1-page ATS-friendly resume with 16 clickable links
src/
  actions/admin.ts        # Protected Server Actions (CRUD)
  app/
    admin/                # Protected CMS routes & login
    api/                  # /api/contact, /api/auth/*, /api/credly/sync, /api/health
    projects/[slug]/      # Dynamic project details pages
    error.tsx             # Route error boundary
    global-error.tsx      # Root error boundary
    opengraph-image.tsx   # Dynamic Edge OG image
    sitemap.ts / robots.ts
  components/
    admin/                # Admin shell, forms, CRUD managers & Credly sync UI
    sections/             # Hero, About, Skills, Projects, Education, Experience, Certifications, Services, Resume, Contact
    ui/                   # Reusable design-system primitives
  config/
    portfolio-defaults.ts # Verified default portfolio content
  lib/                    # auth, credly, data, email, env, logger, prisma, rate-limit, security, utils, validations
  types/                  # Shared DTOs & labels
```

---

## Contact

- **Email:** [kumarsharmarahul881@gmail.com](mailto:kumarsharmarahul881@gmail.com)
- **Phone:** [+91 8864030114](tel:+918864030114)
- **GitHub:** [github.com/Rahulcoder-881](https://github.com/Rahulcoder-881)
- **LinkedIn:** [linkedin.com/in/rahul-sharma-k252206](https://www.linkedin.com/in/rahul-sharma-k252206/)
- **Instagram:** [instagram.com/kumarsr078](https://www.instagram.com/kumarsr078/)

---

<div align="center">

**Designed & Developed by Rahul Kumar Sharma**

</div>
