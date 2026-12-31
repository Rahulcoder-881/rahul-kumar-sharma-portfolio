import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/primitives";
import { getPortfolioData, getProjectBySlug } from "@/lib/data";
import { getSafeHref } from "@/lib/utils";
import { PROJECT_CATEGORY_LABELS } from "@/types/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} | Rahul Kumar Sharma`,
      description: project.shortDescription,
      images: project.thumbnailUrl ? [{ url: project.thumbnailUrl }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const [project, portfolio] = await Promise.all([
    getProjectBySlug(slug),
    getPortfolioData(),
  ]);

  if (!project) {
    notFound();
  }

  const github = getSafeHref(project.githubUrl);
  const live = getSafeHref(project.liveUrl);
  const thumb = getSafeHref(project.thumbnailUrl);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar
        brandLogo={portfolio.profile.brandLogo}
        resumeUrl={portfolio.profile.resumeUrl}
      />
      <main className="relative mx-auto max-w-5xl px-4 pt-32 pb-28 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/2 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#8B5CF6]/14 to-[#3B82F6]/12 blur-[140px]"
        />

        <div className="relative">
          <Link
            href="/#projects"
            className="ghost-outline-button inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#8B5CF6]" />
            Back to Featured Projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <Badge variant="blue">{PROJECT_CATEGORY_LABELS[project.category]}</Badge>
            {project.isFeatured && (
              <Badge variant="accent">
                <Sparkles className="h-3 w-3" />
                Featured
              </Badge>
            )}
            {project.isTemplate && (
              <Badge variant="amber">Editable Sample Project</Badge>
            )}
          </div>

          <h1 className="mt-5 text-balance text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-[1.7] text-[var(--text-secondary)] sm:text-lg">
            {project.shortDescription}
          </p>

          {/* Action Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {github ? (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-button inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                <Github className="h-4 w-4" />
                View Repository
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-[var(--border-strong)] px-5 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
                <Github className="h-4 w-4 opacity-70" />
                Repository URL not yet configured
              </span>
            )}

            {live ? (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-outline-button inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                <ExternalLink className="h-4 w-4 text-[#3B82F6]" />
                Live Demo
              </a>
            ) : null}
          </div>

          {/* Device-style Cover Thumbnail */}
          {thumb && (
            <div className="card-premium mt-12 overflow-hidden rounded-3xl p-2">
              <div className="overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/90 px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/50" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/50" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/50" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    /projects/{project.slug}
                  </span>
                  <span className="h-2 w-8 rounded-full bg-[var(--border-subtle)]" />
                </div>
                <div className="relative aspect-[16/9]">
                  <Image
                    src={thumb}
                    alt={project.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Details Grid */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="card-premium space-y-7 rounded-3xl p-7 sm:p-9 lg:col-span-8">
              <div>
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  Project Overview
                </h2>
                <p className="mt-3.5 whitespace-pre-line text-sm leading-[1.75] text-[var(--text-secondary)] sm:text-[15px]">
                  {project.fullDescription}
                </p>
              </div>

              {project.features.length > 0 && (
                <div className="border-t border-[var(--border-subtle)] pt-7">
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                    Main Features
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="card-premium rounded-3xl p-6">
                <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)]">
                  <Layers className="h-4 w-4 text-[#3B82F6]" />
                  Technology Stack
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card-premium rounded-3xl p-6">
                <h3 className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                  Want to discuss this project?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Reach out through the contact form for questions, feedback, or collaboration.
                </p>
                <Link
                  href="/#contact"
                  className="accent-button mt-5 inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-xs font-semibold"
                >
                  Go to Contact Form
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer profile={portfolio.profile} />
    </div>
  );
}
