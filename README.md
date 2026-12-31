# Rahul Kumar Sharma — Software Developer Portfolio

A modern, dark-first, full-stack personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Prisma**, **Supabase PostgreSQL**, and **Resend**.

> **Honesty First:** No fabricated jobs, degrees, certificates, statistics, repository URLs, or live links are included. All missing personal details use clearly marked editable placeholders managed through `src/config/portfolio-defaults.ts`, the Admin Dashboard, and Supabase PostgreSQL.

---

## Features

- **Premium Dark Design System** — Obsidian background (`#08090F`), secondary surface (`#10121C`), card background (`#151827`), violet (`#8B5CF6`) and electric blue (`#3B82F6`) accents, glassmorphism, subtle radial lighting, and smooth Dark/Light theme toggle.
- **Complete Portfolio Sections**
  - Sticky glass navigation bar with scrollspy active pill, theme toggle, resume download, and responsive mobile drawer
  - Hero with animated rotating role titles, optional confirmed availability badge, CTAs, social links, and profile photo slot
  - About Me split layout with 3 core pillars (*Continuous Learning*, *Problem Solving*, *Building Projects*)
  - Technical Skills grouped into 6 filterable categories (no arbitrary percentage bars)
  - Featured Projects with interactive category filtering (`All`, `Web Development`, `Python`, `Frontend`, `Backend`) and dedicated `/projects/[slug]` detail pages
  - Education vertical timeline
  - Experience / **My Learning Journey** section (displays genuine learning milestones until professional roles are added)
  - Certifications & Achievements grid
  - Services (*What I Can Build*)
  - Resume section with live PDF preview and download button
  - Working Contact form with Zod validation, honeypot spam protection, rate limiting, PostgreSQL persistence, and Resend email notifications
- **Secure Admin Dashboard (`/admin`)**
  - `bcryptjs` password hashing + `jose` HS256 signed `HttpOnly` JWT session cookies
  - Middleware route protection + server-side `requireAdmin()` checks on every page, Server Action, and API route
  - Full CRUD for Profile, Projects, Skills, Education, Experience, Certifications, and Contact Messages (mark read/spam, delete)
- **SEO & Accessibility**
  - Dynamic page metadata, Open Graph image (`/opengraph-image`), Twitter card metadata, `sitemap.xml`, `robots.txt`, SVG favicon, semantic HTML, keyboard focus states, custom `404` and loading screens, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, `next-themes`, `sonner`
- **Backend:** Next.js Server Actions, Route Handlers, Zod validation, sliding-window rate limiting
- **Database:** Supabase PostgreSQL + Prisma ORM v6
- **Auth:** `bcryptjs` + `jose` (HS256 JWT in `HttpOnly`, `SameSite=Lax`, `Secure` cookie)
- **Email:** Resend API (`resend`)
- **Deployment:** Vercel + GitHub

---

## Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your real values:
```bash
cp .env.example .env
```

Generate a secure `SESSION_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 3. Configure Supabase PostgreSQL & Prisma
1. Create a project at [supabase.com](https://supabase.com).
2. In **Project Settings → Database → Connection string**, copy:
   - **Transaction pooler (port 6543)** → `DATABASE_URL` (append `?pgbouncer=true`)
   - **Direct connection (port 5432)** → `DIRECT_URL`
3. Push schema & run initial seed:
```bash
npm run db:generate
npm run db:push
npm run db:seed
```
> Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` (10+ characters) in `.env` before running `npm run db:seed` to create your admin login. **Never commit `.env` or hardcode passwords.**

### 4. Configure Resend Email Delivery
1. Create an API key at [resend.com](https://resend.com).
2. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env`.
3. Verify your sending domain in Resend before using a custom `CONTACT_FROM_EMAIL` in production.

### 5. Run Locally
```bash
npm run dev
```
Open `http://localhost:3000` (and `/admin` for the dashboard).

> **Note:** If `DATABASE_URL` is not configured yet, the public portfolio still renders cleanly using the editable defaults from `src/config/portfolio-defaults.ts`, while `/api/contact` and `/admin/login` truthfully report that environment configuration is required rather than faking writes.

---

## Replacing Editable Placeholders

- **Profile photo:** Save your photo to `public/images/profile.jpg` and set `Profile Image Path` to `/images/profile.jpg` in **Admin → Profile** (or `src/config/portfolio-defaults.ts`).
- **Resume PDF:** Replace `public/resume/rahul-kumar-sharma-resume.pdf` with your final resume PDF (or update `resumeUrl` in **Admin → Profile**).
- **Personal details & links:** Update email, location, GitHub URL, LinkedIn URL, and confirmed availability toggle in **Admin → Profile**.
- **Projects, skills, education, experience, certifications:** Manage directly in the Admin Dashboard once Supabase is connected.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run typecheck` | Run TypeScript type checks |
| `npm run lint` | Run ESLint checks |
| `npm run build` | Generate Prisma Client and build production bundle |
| `npm run start` | Start production server |
| `npm run db:generate` | Regenerate Prisma Client |
| `npm run db:push` | Push Prisma schema to PostgreSQL |
| `npm run db:migrate` | Create and run Prisma migrations |
| `npm run db:seed` | Seed default editable content & admin user |

---

## Deployment on Vercel

1. Push this repository to GitHub (verify `.env` is ignored by `.gitignore`).
2. Import the repository in [vercel.com](https://vercel.com).
3. Add all environment variables from `.env.example` in **Vercel → Settings → Environment Variables**.
   - Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://your-domain.vercel.app`).
   - Note: if using `prisma generate` during Vercel builds, ensure `DATABASE_URL` and `DIRECT_URL` are set in Vercel Environment Variables.
4. Deploy. After the first deploy, run `npm run db:push && npm run db:seed` locally against your production DB (or via CI) to initialize tables and your admin account.

---

## Project Structure

```text
prisma/
  schema.prisma           # Supabase PostgreSQL schema (8 models)
  seed.ts                 # Idempotent seed + env-based admin bootstrap
public/
  images/                 # Project preview artwork (add profile.jpg here)
  resume/                 # Editable resume PDF
src/
  actions/admin.ts        # Protected Server Actions (CRUD)
  app/
    admin/                # Protected dashboard & login routes
    api/                  # /api/contact, /api/auth/*, /api/health
    projects/[slug]/      # Dynamic project details page
    layout.tsx            # Metadata, fonts, providers
    page.tsx              # Portfolio homepage
    loading.tsx           # Branded loader
    not-found.tsx         # Custom 404
    opengraph-image.tsx   # Dynamic OG image
    sitemap.ts            # XML sitemap
    robots.ts             # Robots policy
  components/
    admin/                # Admin shell, forms, CRUD managers
    sections/             # All 10 portfolio sections
    ui/                   # Reusable UI primitives
  config/
    portfolio-defaults.ts # Editable non-fabricated defaults
  lib/                    # auth, prisma, data, email, rate-limit, validations, env
  types/                  # Shared DTOs & category labels
```
