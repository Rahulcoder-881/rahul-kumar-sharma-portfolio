"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/primitives";
import type { EducationDTO } from "@/types/portfolio";

export function EducationSection({ education }: { education: EducationDTO[] }) {
  return (
    <section
      id="education"
      className="section-divider relative scroll-mt-20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Academics"
          title="Education"
          description="Academic background, relevant coursework, and milestones. Update placeholder entries with your actual education details."
        />

        <div className="relative mt-16 space-y-8 pl-10 before:absolute before:left-[13px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gradient-to-b before:from-[#8B5CF6] before:via-[#3B82F6] before:to-transparent">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.48,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-10 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-[#8B5CF6]/60 bg-[var(--bg-primary)] text-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.38)]"
              >
                <GraduationCap className="h-3.5 w-3.5" />
              </span>

              <div className="card-premium rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#7C3AED] dark:text-[#C4B5FD]">
                      {edu.institution}
                    </p>
                    {edu.course && (
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {edu.course}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="blue">{edu.academicYear}</Badge>
                    {edu.isTemplate && <Badge variant="amber">Editable</Badge>}
                  </div>
                </div>

                {edu.coursework.length > 0 && (
                  <div className="mt-6">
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
