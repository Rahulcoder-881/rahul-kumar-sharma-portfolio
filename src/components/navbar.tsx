"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn, getSafeHref } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

interface NavbarProps {
  brandLogo: string;
  resumeUrl: string | null;
}

export function Navbar({ brandLogo, resumeUrl }: NavbarProps) {
  const [activeId, setActiveId] = React.useState<string>("home");
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const safeResumeUrl = getSafeHref(resumeUrl);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const offset = 150;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] shadow-[0_12px_40px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      {/* Subtle scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#3B82F6] opacity-85"
      />

      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          className="group inline-flex items-center gap-0.5 font-mono text-lg font-extrabold tracking-[-0.04em] text-[var(--text-primary)]"
        >
          <span className="transition-colors group-hover:text-[var(--text-primary)]">
            {brandLogo.replace(/\.$/, "")}
          </span>
          <span className="gradient-text text-xl leading-none transition-transform duration-200 group-hover:scale-125">
            .
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className={cn(
            "hidden items-center gap-0.5 rounded-full p-1 transition-all duration-300 xl:flex",
            scrolled
              ? "border border-[var(--border-subtle)] bg-[var(--bg-card)]/70 shadow-[inset_0_1px_0_var(--specular-top)]"
              : "border border-transparent"
          )}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {safeResumeUrl ? (
            <a
              href={safeResumeUrl}
              download
              className="accent-button hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          ) : (
            <Link
              href="/#resume"
              className="accent-button hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[inset_0_1px_0_var(--specular-top)] transition hover:border-[var(--border-strong)] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/95 backdrop-blur-xl xl:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition",
                      isActive
                        ? "border border-[#8B5CF6]/35 bg-[#8B5CF6]/14 text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] opacity-60">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}

              {safeResumeUrl && (
                <a
                  href={safeResumeUrl}
                  download
                  onClick={() => setMobileOpen(false)}
                  className="accent-button mt-3 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold sm:hidden"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
