"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/primitives";
import { getSafeHref } from "@/lib/utils";
import type { CertificationDTO } from "@/types/portfolio";

export function CertificationsSection({
  certifications,
  googleSkillsUrl,
  credlyUrl,
}: {
  certifications: CertificationDTO[];
  googleSkillsUrl?: string | null;
  credlyUrl?: string | null;
}) {
  const safeGoogleSkills = getSafeHref(googleSkillsUrl);
  const safeCredly = getSafeHref(credlyUrl);

  return (
    <section
      id="certifications"
      className="section-divider relative scroll-mt-20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Credentials"
          title="Certifications & Skill Badges"
          description="Verified certificates, Credly skill badges, and Google Skills credentials. Connect your public profile URLs anytime via Admin or .env."
        />

        {(safeGoogleSkills || safeCredly) && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {safeGoogleSkills && (
              <a
                href={safeGoogleSkills}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                <Award className="h-4 w-4" />
                View Google Skills Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {safeCredly && (
              <a
                href={safeCredly}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-outline-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                <Award className="h-4 w-4 text-[#8B5CF6]" />
                View Credly Badges
                <ExternalLink className="h-3.5 w-3.5 text-[#3B82F6]" />
              </a>
            )}
          </div>
        )}

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => {
            const img = getSafeHref(cert.imageUrl);
            const verify = getSafeHref(cert.verifyUrl);

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="card-premium group flex flex-col overflow-hidden rounded-3xl p-2"
              >
                <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  {img ? (
                    <Image
                      src={img}
                      alt={cert.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className={
                        img.includes("credly.com") || img.includes("/images/badges/")
                          ? "object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                          : "object-cover transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                  ) : (
                    <div className="bg-grid-pattern relative flex h-full w-full items-center justify-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/10 via-transparent to-[#3B82F6]/10"
                      />
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[var(--bg-card)]/90 text-[#8B5CF6] shadow-[0_12px_28px_-10px_rgba(139,92,246,0.45)] transition-transform duration-300 group-hover:scale-110">
                        <Award className="h-8 w-8" />
                      </div>
                    </div>
                  )}
                  {cert.isTemplate && (
                    <Badge
                      variant="amber"
                      className="absolute left-3.5 top-3.5 border-amber-500/45 bg-[#08090F]/70 text-amber-200 backdrop-blur-md"
                    >
                      Editable Placeholder
                    </Badge>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 pt-6">
                  <h3 className="text-base font-bold leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
                    {cert.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#7C3AED] dark:text-[#C4B5FD]">
                    {cert.organization}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
                    <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
                    {cert.issueDate}
                  </p>

                  <div className="mt-auto pt-5">
                    {verify ? (
                      <a
                        href={verify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ghost-outline-button inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                      >
                        Verify Credential
                        <ExternalLink className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-secondary)]">
                        Verification link pending
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
