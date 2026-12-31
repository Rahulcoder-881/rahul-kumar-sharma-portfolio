"use client";

import { motion } from "framer-motion";
import { Briefcase, Compass } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/primitives";
import { EXPERIENCE_TYPE_LABELS, type ExperienceDTO } from "@/types/portfolio";

interface ExperienceSectionProps {
  experience: ExperienceDTO[];
  experienceMode: string;
}

export function ExperienceSection({
  experience,
  experienceMode,
}: ExperienceSectionProps) {
  const isJourneyOnly =
    experienceMode === "journey" ||
    experience.every((item) => item.type === "LEARNING");

  return (
    <section
      id="experience"
      className="section-divider section-alt relative scroll-mt-20 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 right-[10%] h-[300px] w-[360px] rounded-full bg-[#3B82F6]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow={isJourneyOnly ? "Growth Path" : "Career"}
          title={isJourneyOnly ? "My Learning Journey" : "Experience & Journey"}
          description={
            isJourneyOnly
              ? "Genuine learning milestones and practical project focus—zero fabricated employment history. Switch to Experience mode in Admin when adding roles or internships."
              : "Professional roles, internships, freelance work, technical contributions, and practical development milestones."
          }
        />

        <div className="relative mt-16 space-y-6 pl-10 before:absolute before:left-[13px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gradient-to-b before:from-[#3B82F6] before:via-[#8B5CF6] before:to-transparent">
          {experience.map((item, idx) => {
            const Icon = item.type === "LEARNING" ? Compass : Briefcase;
            return (
              <motion.div
                key={item.id}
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
                  className="absolute -left-10 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-[#3B82F6]/60 bg-[var(--bg-primary)] text-[#3B82F6] shadow-[0_0_16px_rgba(59,130,246,0.38)]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>

                <div className="card-premium rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                        {item.title}
                      </h3>
                      {item.organization && (
                        <p className="mt-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                          {item.organization}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="accent">
                        {EXPERIENCE_TYPE_LABELS[item.type]}
                      </Badge>
                      <Badge variant="default">{item.period}</Badge>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-[1.7] text-[var(--text-secondary)]">
                    {item.description}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-secondary)]">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
