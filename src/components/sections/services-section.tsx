"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { SkillIcon } from "@/components/skill-icon";
import type { ServiceItem } from "@/types/portfolio";

export function ServicesSection({ services }: { services: ServiceItem[] }) {
  return (
    <section
      id="services"
      className="section-divider section-alt relative scroll-mt-20 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[14%] h-[280px] w-[420px] rounded-full bg-[#8B5CF6]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Services"
          title="What I Can Build"
          description="Core software development areas aligned with my focus on clean code, responsive design, and practical engineering."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.44,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="card-premium group flex flex-col rounded-3xl p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-gradient-to-br from-[#8B5CF6]/16 to-[#3B82F6]/16 text-[#8B5CF6] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-250 group-hover:scale-105 group-hover:border-[#3B82F6]/50 group-hover:text-[#3B82F6]">
                  <SkillIcon iconKey={service.iconKey} className="h-6 w-6" />
                </div>
                <span className="font-mono text-xs text-[var(--text-secondary)]/65">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-6 text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                {service.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.68] text-[var(--text-secondary)]">
                {service.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
