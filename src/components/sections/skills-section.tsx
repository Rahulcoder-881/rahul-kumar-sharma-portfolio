"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { SkillIcon } from "@/components/skill-icon";
import { Badge } from "@/components/ui/primitives";
import {
  SKILL_CATEGORY_LABELS,
  type SkillCategoryValue,
  type SkillDTO,
} from "@/types/portfolio";
import { cn } from "@/lib/utils";

const CATEGORY_ORDER: SkillCategoryValue[] = [
  "PROGRAMMING_LANGUAGES",
  "FRONTEND_DEVELOPMENT",
  "BACKEND_DEVELOPMENT",
  "DATABASES",
  "DEVELOPER_TOOLS",
  "OTHER_SKILLS",
];

export function SkillsSection({ skills }: { skills: SkillDTO[] }) {
  const [selected, setSelected] = React.useState<"ALL" | SkillCategoryValue>("ALL");

  const availableCategories = React.useMemo(
    () => CATEGORY_ORDER.filter((cat) => skills.some((s) => s.category === cat)),
    [skills]
  );

  const visibleCategories =
    selected === "ALL"
      ? availableCategories
      : availableCategories.filter((c) => c === selected);

  return (
    <section
      id="skills"
      className="section-divider relative scroll-mt-20 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-[6%] h-[320px] w-[360px] rounded-full bg-[#3B82F6]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Capabilities"
          title="Technical Skills"
          description="An editable selection of languages, frameworks, databases, and developer tools. Keep only the technologies you genuinely work with."
        />

        {/* Glass Category Filter Dock */}
        <div className="mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="filter-dock inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl p-1.5 sm:rounded-full"
          >
            {(["ALL", ...availableCategories] as const).map((cat) => {
              const isActive = selected === cat;
              const label =
                cat === "ALL" ? "All Categories" : SKILL_CATEGORY_LABELS[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(cat)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4",
                    isActive
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] shadow-[0_6px_18px_-6px_rgba(139,92,246,0.55)]"
                    />
                  )}
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Skill Cards */}
        <div className="mt-14 space-y-14">
          {visibleCategories.map((category) => {
            const groupSkills = skills.filter((s) => s.category === category);
            return (
              <div key={category}>
                <div className="mb-6 flex items-center gap-4">
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                    {SKILL_CATEGORY_LABELS[category]}
                  </h3>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {String(groupSkills.length).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-gradient-to-r from-[var(--border-strong)] via-[var(--border-subtle)] to-transparent"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {groupSkills.map((skill, idx) => (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.38,
                        delay: Math.min(idx * 0.04, 0.24),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="card-premium group rounded-2xl p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-gradient-to-br from-[#8B5CF6]/15 to-[#3B82F6]/15 text-[#8B5CF6] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-250 group-hover:scale-105 group-hover:border-[#3B82F6]/45 group-hover:text-[#3B82F6]">
                          <SkillIcon iconKey={skill.iconKey} className="h-5 w-5" />
                        </div>
                        {skill.proficiency ? (
                          <Badge variant="accent">{skill.proficiency}</Badge>
                        ) : null}
                      </div>
                      <h4 className="mt-4 text-[15px] font-semibold tracking-tight text-[var(--text-primary)]">
                        {skill.name}
                      </h4>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                        {skill.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
