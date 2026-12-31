"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Lightbulb, Mail, MapPin, Rocket, Target, UserRound } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { getSafeHref, isPlaceholder } from "@/lib/utils";
import type { ProfileDTO } from "@/types/portfolio";

const PILLARS = [
  {
    number: "01",
    title: "Continuous Learning",
    description:
      "Exploring modern tools, languages, and engineering practices with curiosity and consistency.",
    icon: BookOpen,
    accent: "text-[#8B5CF6] bg-[#8B5CF6]/12 border-[#8B5CF6]/30",
  },
  {
    number: "02",
    title: "Problem Solving",
    description:
      "Breaking complex challenges into logical steps to build reliable, maintainable solutions.",
    icon: Lightbulb,
    accent: "text-[#3B82F6] bg-[#3B82F6]/12 border-[#3B82F6]/30",
  },
  {
    number: "03",
    title: "Building Projects",
    description:
      "Turning concepts into practical software through clean code and hands-on implementation.",
    icon: Rocket,
    accent: "text-indigo-400 bg-indigo-500/12 border-indigo-500/30",
  },
] as const;

export function AboutSection({ profile }: { profile: ProfileDTO }) {
  const profileImg = getSafeHref(profile.profileImageUrl);
  const showLocation = profile.location && !isPlaceholder(profile.location);
  const hasRealEmail = profile.email && !isPlaceholder(profile.email);
  const aboutParagraphs = profile.aboutDescription
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section
      id="about"
      className="section-divider section-alt relative scroll-mt-20 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[8%] h-[300px] w-[360px] rounded-full bg-[#8B5CF6]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="About Me"
          description="My mindset, programming interests, development goals, and focus on continuous learning."
        />

        <div className="mt-16 grid items-start gap-8 lg:grid-cols-12">
          {/* Left visual + goals */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="card-premium overflow-hidden rounded-3xl p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--bg-primary)]">
                {profileImg ? (
                  <>
                    <Image
                      src={profileImg}
                      alt={`${profile.fullName} — About`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 460px"
                      className="object-cover object-[50%_14%]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090F]/65 via-transparent to-[#08090F]/10"
                    />
                  </>
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div
                      aria-hidden="true"
                      className="bg-grid-pattern absolute inset-0 opacity-65"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/8 via-transparent to-[#3B82F6]/8"
                    />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 text-[#8B5CF6] shadow-[0_12px_30px_-10px_rgba(139,92,246,0.45)]">
                      <UserRound className="h-8 w-8" />
                    </div>
                    <p className="relative mt-4 text-base font-bold tracking-tight text-[var(--text-primary)]">
                      {profile.fullName}
                    </p>
                    <p className="relative mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6] dark:text-[#A78BFA]">
                      {profile.professionalTitle}
                    </p>
                    {showLocation ? (
                      <span className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                        <MapPin className="h-3 w-3 text-[#3B82F6]" />
                        {profile.location}
                      </span>
                    ) : hasRealEmail ? (
                      <a
                        href={`mailto:${profile.email}`}
                        className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <Mail className="h-3 w-3 text-[#3B82F6]" />
                        {profile.email}
                      </a>
                    ) : null}
                  </div>
                )}
              </div>
            </div>

            <div className="card-premium rounded-3xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/12 text-[#3B82F6]">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                    Development Goals
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {profile.goalsSummary}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right narrative + 3 pillars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-7"
          >
            <div className="card-premium space-y-4 rounded-3xl p-7 sm:p-9">
              {aboutParagraphs.map((para, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-lg font-medium leading-relaxed tracking-[-0.01em] text-[var(--text-primary)] sm:text-[1.15rem]"
                      : "text-[15px] leading-[1.72] text-[var(--text-secondary)]"
                  }
                >
                  {para}
                </p>
              ))}

              <div className="grid gap-6 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B5CF6] dark:text-[#A78BFA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                    Learning Journey
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {profile.journeySummary}
                  </p>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6] dark:text-[#60A5FA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                    Programming Interests
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {profile.approachSummary}
                  </p>
                </div>
              </div>
            </div>

            {/* 3 info cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="card-premium group rounded-2xl p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${pillar.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[11px] text-[var(--text-secondary)]/70">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
