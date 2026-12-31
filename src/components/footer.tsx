"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, Github, Instagram, Linkedin, Lock, Mail, Phone } from "lucide-react";
import { formatTelHref, getSafeHref, isPlaceholder } from "@/lib/utils";
import type { ProfileDTO } from "@/types/portfolio";

const QUICK_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function Footer({ profile }: { profile: ProfileDTO }) {
  const [showTop, setShowTop] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const github = getSafeHref(profile.githubUrl);
  const linkedin = getSafeHref(profile.linkedinUrl);
  const instagram = getSafeHref(profile.instagramUrl);
  const hasEmail = profile.email && !isPlaceholder(profile.email);
  const telHref = formatTelHref(profile.phone);

  return (
    <footer className="section-divider section-alt relative">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link
              href="/#home"
              className="inline-flex items-center gap-0.5 font-mono text-xl font-extrabold tracking-[-0.04em] text-[var(--text-primary)]"
            >
              {profile.brandLogo.replace(/\.$/, "")}
              <span className="gradient-text text-2xl leading-none">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Designed &amp; Developed by {profile.fullName}.
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
              {hasEmail && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 transition hover:text-[#8B5CF6]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  {profile.email}
                </a>
              )}
              {telHref && profile.phone && (
                <a
                  href={telHref}
                  className="flex items-center gap-2 transition hover:text-[#3B82F6]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#3B82F6]" />
                  {profile.phone}
                </a>
              )}
            </div>
          </div>

          {/* Quick Navigation */}
          <nav
            aria-label="Footer quick navigation"
            className="md:col-span-3"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social & Admin */}
          <div className="md:col-span-4 md:text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              Connect
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5 md:justify-end">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="ghost-outline-button flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[#8B5CF6]"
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
                  className="ghost-outline-button flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[#3B82F6]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram profile"
                  className="ghost-outline-button flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[#A78BFA]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              <Link
                href="/admin"
                className="ghost-outline-button inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Lock className="h-3 w-3 text-[#8B5CF6]" />
                Admin
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Built with Next.js · TypeScript · Tailwind CSS
          </p>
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
