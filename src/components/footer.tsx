"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, Github, Linkedin, Lock, Mail } from "lucide-react";
import { getSafeHref, isPlaceholder } from "@/lib/utils";
import type { ProfileDTO } from "@/types/portfolio";

export function Footer({ profile }: { profile: ProfileDTO }) {
  const [showTop, setShowTop] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const github = getSafeHref(profile.githubUrl);
  const linkedin = getSafeHref(profile.linkedinUrl);
  const hasEmail = profile.email && !isPlaceholder(profile.email);

  return (
    <footer className="section-divider section-alt relative">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <Link
            href="/#home"
            className="inline-flex items-center gap-0.5 font-mono text-lg font-extrabold tracking-[-0.04em] text-[var(--text-primary)]"
          >
            {profile.brandLogo.replace(/\.$/, "")}
            <span className="gradient-text text-xl leading-none">.</span>
          </Link>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            © {new Date().getFullYear()} {profile.fullName}. Crafted with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="ghost-outline-button flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[#8B5CF6]"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="ghost-outline-button flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[#3B82F6]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {hasEmail && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="ghost-outline-button flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[#8B5CF6]"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          <Link
            href="/admin"
            className="ghost-outline-button inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Lock className="h-3 w-3 text-[#8B5CF6]" />
            Admin
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] text-[var(--text-primary)] shadow-[0_12px_32px_-8px_rgba(139,92,246,0.45),inset_0_1px_0_var(--specular-top)] backdrop-blur-xl transition-all duration-250 hover:-translate-y-1 hover:bg-[#8B5CF6] hover:text-white ${
          showTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
