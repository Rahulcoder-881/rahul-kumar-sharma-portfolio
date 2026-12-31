"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  index?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  index,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] shadow-[inset_0_1px_0_var(--specular-top)]",
          align === "center" ? "mx-auto" : ""
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] shadow-[0_0_8px_rgba(139,92,246,0.7)]" />
        {index ? (
          <span className="text-[var(--text-secondary)]">{index}</span>
        ) : null}
        {index ? (
          <span className="h-2.5 w-px bg-[var(--border-strong)]" aria-hidden="true" />
        ) : null}
        <span className="text-[#8B5CF6] dark:text-[#A78BFA]">{eyebrow}</span>
      </div>

      <h2 className="mt-5 text-balance text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>

      {description ? (
        <p className="mt-4 text-balance text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {description}
        </p>
      ) : null}

      <div
        aria-hidden="true"
        className={cn(
          "mt-6 h-px w-24",
          align === "center"
            ? "mx-auto bg-gradient-to-r from-transparent via-[#8B5CF6]/70 to-transparent"
            : "bg-gradient-to-r from-[#8B5CF6]/75 via-[#3B82F6]/60 to-transparent"
        )}
      />
    </motion.div>
  );
}
