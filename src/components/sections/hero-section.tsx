"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Sparkles,
  UserRound,
} from "lucide-react";
import { ANIMATED_ROLES } from "@/config/portfolio-defaults";
import { getSafeHref, isPlaceholder } from "@/lib/utils";
import type { ProfileDTO } from "@/types/portfolio";

export function HeroSection({ profile }: { profile: ProfileDTO }) {
  const [roleIndex, setRoleIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ANIMATED_ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const github = getSafeHref(profile.githubUrl);
  const linkedin = getSafeHref(profile.linkedinUrl);
  const instagram = getSafeHref(profile.instagramUrl);
  const resumeHref = getSafeHref(profile.resumeUrl);
  const profileImg = getSafeHref(profile.profileImageUrl);
  const hasRealEmail = profile.email && !isPlaceholder(profile.email);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Subtle architectural grid & softly animated ambient lighting */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_32%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-float pointer-events-none absolute -top-32 left-[12%] h-[460px] w-[460px] rounded-full bg-[#8B5CF6]/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-float-delayed pointer-events-none absolute bottom-8 right-[10%] h-[420px] w-[420px] rounded-full bg-[#3B82F6]/18 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/8 blur-[130px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left editorial copy */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="flex flex-wrap items-center gap-3">
            {profile.isAvailable && (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availabilityLabel}
              </div>
            )}

            <p className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-4 py-1.5 font-mono text-[11px] uppercase leading-snug tracking-[0.14em] text-[var(--text-secondary)] shadow-[inset_0_1px_0_var(--specular-top)] sm:rounded-full sm:tracking-[0.16em]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
              <span>{profile.headline}</span>
            </p>
          </div>

          <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-[#8B5CF6] dark:text-[#A78BFA] sm:text-sm">
            HELLO, I&apos;M
          </p>

          <h1 className="mt-2.5 text-balance text-4xl font-extrabold uppercase leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl md:text-6xl lg:text-[4rem]">
            <span className="gradient-text">{profile.fullName}</span>
          </h1>

          {/* Animated Developer Title */}
          <div className="mt-4 flex h-10 items-center gap-3.5 overflow-hidden text-lg font-bold uppercase tracking-[0.12em] sm:text-xl">
            <span
              aria-hidden="true"
              className="h-[2px] w-10 shrink-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
            />
            <div className="relative h-9 flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ANIMATED_ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center text-[var(--text-primary)]"
                >
                  {ANIMATED_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-6 max-w-xl text-base leading-[1.72] text-[var(--text-secondary)] sm:text-[1.08rem]">
            {profile.heroDescription}
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="accent-button group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              View My Projects
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a
              href={resumeHref ?? "#resume"}
              download={Boolean(resumeHref)}
              className="ghost-outline-button inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4 text-[#8B5CF6]" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-semibold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              <Mail className="h-4 w-4 text-[#3B82F6]" />
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-6">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rahul Kumar Sharma on GitHub"
                className="ghost-outline-button inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-3.5 w-3.5 text-[#8B5CF6]" />
                GitHub
              </a>
            )}

            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rahul Kumar Sharma on LinkedIn"
                className="ghost-outline-button inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#3B82F6]" />
                LinkedIn
              </a>
            )}

            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rahul Kumar Sharma on Instagram"
                className="ghost-outline-button inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#A78BFA]" />
                Instagram
              </a>
            )}

            {hasRealEmail && (
              <a
                href={`mailto:${profile.email}`}
                className="ghost-outline-button inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-3.5 w-3.5 text-[#8B5CF6]" />
                {profile.email}
              </a>
            )}
          </div>
        </motion.div>

        {/* Right visual composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:ml-auto"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#8B5CF6]/20 via-transparent to-[#3B82F6]/20 blur-2xl"
          />

          <div className="relative rounded-[28px] border border-[var(--border-strong)] bg-gradient-to-br from-[#8B5CF6]/25 via-[var(--bg-card)] to-[#3B82F6]/25 p-1.5 shadow-[0_30px_70px_-28px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.16)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[var(--bg-secondary)]">
              {profileImg ? (
                <>
                  <Image
                    src={profileImg}
                    alt={`Portrait of ${profile.fullName}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-[50%_15%]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090F]/70 via-transparent to-[#08090F]/15"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/15 via-transparent to-[#3B82F6]/15"
                  />
                </>
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-8 text-center">
                  <div
                    aria-hidden="true"
                    className="bg-grid-pattern absolute inset-0 opacity-75"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -top-14 -right-14 h-52 w-52 rounded-full bg-[#8B5CF6]/25 blur-[75px]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-14 -left-14 h-52 w-52 rounded-full bg-[#3B82F6]/25 blur-[75px]"
                  />

                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="relative flex h-32 w-32 items-center justify-center rounded-3xl border border-[#8B5CF6]/45 bg-[var(--bg-card)]/90 shadow-[0_20px_50px_-14px_rgba(139,92,246,0.38),inset_0_1px_0_var(--specular-top)] backdrop-blur-md"
                  >
                    <span className="gradient-text font-mono text-4xl font-extrabold tracking-tight">
                      RKS
                    </span>
                  </motion.div>

                  <p className="relative mt-7 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#8B5CF6] dark:text-[#A78BFA]">
                    {profile.professionalTitle}
                  </p>
                  <p className="relative mt-2.5 max-w-[250px] text-xs leading-relaxed text-[var(--text-secondary)]">
                    Portrait slot ready — upload your photo in{" "}
                    <span className="font-mono text-[var(--text-primary)]">
                      Admin → Profile
                    </span>{" "}
                    or{" "}
                    <span className="font-mono text-[var(--text-primary)]">
                      public/images/
                    </span>
                  </p>
                  <span className="relative mt-5 inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)]/85 px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    <UserRound className="h-3 w-3 text-[#8B5CF6]" />
                    Profile Photo Slot
                  </span>
                </div>
              )}
            </div>

            {/* Floating craft badge */}
            <div className="glass-panel absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-white shadow-[0_8px_20px_-6px_rgba(139,92,246,0.65)]">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-tight text-[var(--text-primary)]">
                  Clean Code &amp; Craft
                </p>
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                  Code · Learn · Build
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle desktop scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About Me section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] lg:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#8B5CF6]" />
        </motion.span>
      </a>
    </section>
  );
}
