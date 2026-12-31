"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/primitives";
import { cn, getSafeHref } from "@/lib/utils";
import {
  PROJECT_CATEGORY_LABELS,
  type ProjectCategoryValue,
  type ProjectDTO,
} from "@/types/portfolio";

const FILTERS: { key: "ALL" | ProjectCategoryValue; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "WEB_DEVELOPMENT", label: "Web Development" },
  { key: "PYTHON", label: "Python" },
  { key: "FRONTEND", label: "Frontend" },
  { key: "BACKEND", label: "Backend" },
];

export function ProjectsSection({ projects }: { projects: ProjectDTO[] }) {
  const [activeFilter, setActiveFilter] = React.useState<"ALL" | ProjectCategoryValue>(
    "ALL"
  );

  const filtered = React.useMemo(() => {
    if (activeFilter === "ALL") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter, projects]);

  return (
    <section
      id="projects"
      className="section-divider section-alt relative scroll-mt-20 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#8B5CF6]/12 via-[#6366F1]/10 to-[#3B82F6]/12 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Real software builds and deployed applications from GitHub and Vercel. Click any project card to explore its architecture, stack, and live links."
        />

        {/* Glass Category Filter Dock */}
        <div className="mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="filter-dock inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl p-1.5 sm:rounded-full"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-[13px]",
                    isActive
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] shadow-[0_8px_22px_-6px_rgba(139,92,246,0.58)]"
                    />
                  )}
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Gallery Grid */}
        <motion.div layout className="mt-14 grid gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const github = getSafeHref(project.githubUrl);
              const live = getSafeHref(project.liveUrl);
              const thumb = getSafeHref(project.thumbnailUrl);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.05, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "card-premium group flex flex-col overflow-hidden rounded-3xl p-2",
                    activeFilter === "ALL" && idx === 0 && "md:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch"
                  )}
                >
                  {/* Device-style Beveled Preview Frame */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className={cn(
                      "relative overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-primary)]",
                      activeFilter === "ALL" && idx === 0 && "lg:col-span-7"
                    )}
                  >
                    {/* Subtle window bar */}
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/90 px-3.5 py-2">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-rose-500/50" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/50" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/50" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                        {project.slug.slice(0, 28)}
                      </span>
                      <span className="h-2 w-8 rounded-full bg-[var(--border-subtle)]" />
                    </div>

                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      {thumb ? (
                        <Image
                          src={thumb}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 600px"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                        />
                      ) : (
                        <div className="bg-grid-pattern flex h-full w-full items-center justify-center">
                          <span className="font-mono text-xs text-[var(--text-secondary)]">
                            No preview image
                          </span>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#08090F]/85 via-[#08090F]/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-70"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/0 via-transparent to-[#3B82F6]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />

                      <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
                        {project.isFeatured && (
                          <Badge
                            variant="accent"
                            className="border-[#8B5CF6]/50 bg-[#08090F]/70 text-[#DDD6FE] backdrop-blur-md"
                          >
                            <Sparkles className="h-3 w-3" />
                            Featured
                          </Badge>
                        )}
                        {project.isTemplate && (
                          <Badge
                            variant="amber"
                            className="border-amber-500/45 bg-[#08090F]/70 text-amber-200 backdrop-blur-md"
                          >
                            Editable Sample
                          </Badge>
                        )}
                      </div>

                      <span
                        aria-hidden="true"
                        className="absolute right-3.5 bottom-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#08090F]/75 text-white opacity-90 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#8B5CF6] group-hover:bg-[#8B5CF6]"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div
                    className={cn(
                      "flex flex-1 flex-col p-5 pt-6 sm:p-6",
                      activeFilter === "ALL" && idx === 0 && "lg:col-span-5 lg:justify-between lg:p-7"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="blue">
                        {PROJECT_CATEGORY_LABELS[project.category]}
                      </Badge>
                      <span className="font-mono text-[11px] text-[var(--text-secondary)]/80">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-[#8B5CF6] dark:hover:text-[#A78BFA]"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.68] text-[var(--text-secondary)]">
                      {project.shortDescription}
                    </p>

                    {/* Features */}
                    {project.features.length > 0 && (
                      <ul className="mt-5 space-y-2 text-[13px] text-[var(--text-secondary)]">
                        {project.features.slice(0, 3).map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Stack Chips */}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--border-strong)]/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-auto pt-6">
                      <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-5">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="accent-button inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                        >
                          View Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>

                        {github ? (
                          <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ghost-outline-button inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                          >
                            <Github className="h-3.5 w-3.5 text-[#8B5CF6]" />
                            GitHub
                          </a>
                        ) : (
                          <span
                            title="Add repository URL in Admin > Projects"
                            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-secondary)]"
                          >
                            <Github className="h-3.5 w-3.5 opacity-60" />
                            Repo URL Unset
                          </span>
                        )}

                        {live ? (
                          <a
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ghost-outline-button inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-[#3B82F6]" />
                            Live Demo
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="card-premium mt-12 rounded-3xl p-12 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No projects found in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
