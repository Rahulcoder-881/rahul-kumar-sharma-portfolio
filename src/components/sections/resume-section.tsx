"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { getSafeHref } from "@/lib/utils";

export function ResumeSection({ resumeUrl }: { resumeUrl: string | null }) {
  const safeUrl = getSafeHref(resumeUrl);

  return (
    <section
      id="resume"
      className="section-divider relative scroll-mt-20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="Curriculum Vitae"
          title="Explore My Resume"
          description="Preview or download my resume PDF. Replace the editable template file in public/resume/rahul-kumar-sharma-resume.pdf with your final PDF anytime."
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="card-premium mt-14 overflow-hidden rounded-3xl p-2"
        >
          <div className="overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/90 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3.5">
                <div className="hidden items-center gap-1.5 pr-1 sm:flex" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/50" />
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#8B5CF6]">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                    Rahul Kumar Sharma — Resume
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                    {safeUrl ?? "Editable PDF path not set"}
                  </p>
                </div>
              </div>

              {safeUrl && (
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={safeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ghost-outline-button inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#3B82F6]" />
                    Open PDF
                  </a>
                  <a
                    href={safeUrl}
                    download
                    className="accent-button inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Resume
                  </a>
                </div>
              )}
            </div>

            {safeUrl ? (
              <div className="relative h-[540px] w-full bg-[var(--bg-primary)]">
                <iframe
                  src={`${safeUrl}#view=FitH`}
                  title="Rahul Kumar Sharma Resume Preview"
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center p-8 text-center">
                <FileText className="h-10 w-10 text-[var(--text-secondary)] opacity-60" />
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  Add your resume PDF path in{" "}
                  <span className="font-mono">Admin → Profile</span> to enable
                  inline preview and downloads.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
