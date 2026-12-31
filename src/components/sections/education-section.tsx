"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Calendar, GraduationCap } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/primitives";
import type { EducationDTO } from "@/types/portfolio";

export function EducationSection({ education }: { education: EducationDTO[] }) {
  return (
    <section
      id="education"
      className="section-divider relative scroll-mt-20 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-[12%] h-[300px] w-[380px] rounded-full bg-[#8B5CF6]/10 blur-[135px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Academics"
          title="Education"
          description="Academic foundation in Physical Science with Computer Science at the University of Delhi."
        />

        <div className="relative mt-16 space-y-8 pl-10 before:absolute before:left-[13px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gradient-to-b before:from-[#8B5CF6] before:via-[#3B82F6] before:to-transparent">
          {education.map((edu, idx) => {
            const isSlc = edu.institution.toLowerCase().includes("shyam lal college");
            const isPursuing = edu.academicYear.toLowerCase().includes("pursuing");
            const [collegeName, ...restParts] = edu.institution.split(",");
            const universityName = restParts.join(",").trim();
            const yearRange = edu.academicYear.split("|")[0]?.trim() || edu.academicYear;

            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-10 top-8 flex h-7 w-7 items-center justify-center rounded-full border border-[#8B5CF6]/65 bg-[var(--bg-primary)] text-[#8B5CF6] shadow-[0_0_18px_rgba(139,92,246,0.45)]"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>

                <article className="card-premium group overflow-hidden rounded-3xl p-2">
                  {/* Verified Official Campus Header Banner */}
                  {isSlc && (
                    <div className="relative h-48 w-full overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-primary)] sm:h-56">
                      <Image
                        src="/images/slc-campus.webp"
                        alt="Shyam Lal College campus, University of Delhi"
                        fill
                        sizes="(max-width: 1024px) 100vw, 960px"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#08090F]/92 via-[#08090F]/45 to-[#08090F]/20"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6]/20 via-transparent to-[#3B82F6]/20"
                      />

                      {/* Official Logo & Status Badges */}
                      <div className="absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-3 sm:inset-x-6 sm:top-5">
                        <div className="inline-flex items-center rounded-xl border border-white/20 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-md">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/images/slc-logo.svg"
                            alt="Official Shyam Lal College logo"
                            className="h-8 w-auto sm:h-9"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {isPursuing && (
                            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-[#08090F]/75 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur-md">
                              <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                              </span>
                              Currently Pursuing
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/45 bg-[#08090F]/75 px-3.5 py-1.5 font-mono text-xs font-medium text-[#BFDBFE] backdrop-blur-md">
                            <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
                            {yearRange}
                          </span>
                        </div>
                      </div>

                      {/* Institution Overlay Title */}
                      <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-5">
                        <h3 className="text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl">
                          {collegeName}
                        </h3>
                        {universityName && (
                          <p className="mt-1 text-sm font-medium text-[#C4B5FD] sm:text-base">
                            {universityName}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="p-6 sm:p-8">
                    {!isSlc && (
                      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
                            {collegeName}
                          </h3>
                          {universityName && (
                            <p className="mt-1 text-sm font-medium text-[#7C3AED] dark:text-[#C4B5FD]">
                              {universityName}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="blue">{yearRange}</Badge>
                          {isPursuing && (
                            <Badge variant="emerald">Currently Pursuing</Badge>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1.5">
                        <p className="text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                          {edu.degree}
                        </p>
                        {edu.course && (
                          <p className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] sm:text-base">
                            <BookOpen className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                            {edu.course}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {!isSlc && (
                          <>
                            <Badge variant="accent" className="px-3.5 py-1 text-xs">
                              {yearRange}
                            </Badge>
                            {isPursuing && (
                              <Badge variant="emerald" className="px-3.5 py-1 text-xs">
                                Currently Pursuing
                              </Badge>
                            )}
                          </>
                        )}
                        {isSlc && (
                          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]">
                            {edu.academicYear}
                          </span>
                        )}
                        {edu.isTemplate && <Badge variant="amber">Editable</Badge>}
                      </div>
                    </div>

                    {edu.coursework.length > 0 && (
                      <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                          Relevant Coursework
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {edu.coursework.map((item) => (
                            <span
                              key={item}
                              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-3 py-1 text-xs text-[var(--text-secondary)]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {edu.achievements.length > 0 && (
                      <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                          Academic Achievements
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-secondary)]">
                          {edu.achievements.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
