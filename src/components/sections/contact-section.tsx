"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { SectionHeader } from "@/components/ui/section-header";
import { contactFormSchema } from "@/lib/validations";
import { getSafeHref, isPlaceholder } from "@/lib/utils";
import type { ProfileDTO } from "@/types/portfolio";

type FieldErrors = Partial<
  Record<"fullName" | "email" | "subject" | "message", string>
>;

export function ContactSection({ profile }: { profile: ProfileDTO }) {
  const [form, setForm] = React.useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
    website: "", // honeypot
  });
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [statusNote, setStatusNote] = React.useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const github = getSafeHref(profile.githubUrl);
  const linkedin = getSafeHref(profile.linkedinUrl);
  const hasEmail = profile.email && !isPlaceholder(profile.email);
  const hasLocation = profile.location && !isPlaceholder(profile.location);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatusNote(null);

    const parsed = contactFormSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      const flat = parsed.error.flatten().fieldErrors;
      if (flat.fullName?.[0]) nextErrors.fullName = flat.fullName[0];
      if (flat.email?.[0]) nextErrors.email = flat.email[0];
      if (flat.subject?.[0]) nextErrors.subject = flat.subject[0];
      if (flat.message?.[0]) nextErrors.message = flat.message[0];
      setErrors(nextErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (!response.ok || !payload.success) {
        if (payload.errors) {
          setErrors({
            fullName: payload.errors.fullName?.[0],
            email: payload.errors.email?.[0],
            subject: payload.errors.subject?.[0],
            message: payload.errors.message?.[0],
          });
        }
        const msg = payload.message || "Unable to send your message right now.";
        setStatusNote({ type: "error", text: msg });
        toast.error(msg);
        return;
      }

      const okMsg = payload.message || "Message sent successfully!";
      setStatusNote({ type: "success", text: okMsg });
      toast.success(okMsg);
      setForm({ fullName: "", email: "", subject: "", message: "", website: "" });
    } catch {
      const msg = "Network error while sending message. Please try again.";
      setStatusNote({ type: "error", text: msg });
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="section-divider section-alt relative scroll-mt-20 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[18%] h-[360px] w-[520px] rounded-full bg-gradient-to-r from-[#8B5CF6]/14 to-[#3B82F6]/12 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="09"
          eyebrow="Get In Touch"
          title="Let's Build Something Great Together."
          description="Have a question, project idea, or opportunity to discuss? Send a message directly through the form below."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="card-premium rounded-3xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#8B5CF6] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                    Professional Email
                  </p>
                  {hasEmail ? (
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1.5 block break-all text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[#8B5CF6]"
                    >
                      {profile.email}
                    </a>
                  ) : (
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      [ADD YOUR PROFESSIONAL EMAIL]
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="card-premium rounded-3xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 text-[#3B82F6] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                    Location
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {hasLocation ? profile.location : "[ADD YOUR CITY AND COUNTRY]"}
                  </p>
                </div>
              </div>
            </div>

            <div className="card-premium grid grid-cols-2 gap-3 rounded-3xl p-4">
              {github ? (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ghost-outline-button flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-medium"
                >
                  <Github className="h-4 w-4 text-[#8B5CF6]" />
                  GitHub
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border-subtle)] px-4 py-3.5 text-xs text-[var(--text-secondary)]">
                  <Github className="h-4 w-4 opacity-60" />
                  GitHub Unset
                </div>
              )}

              {linkedin ? (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ghost-outline-button flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-medium"
                >
                  <Linkedin className="h-4 w-4 text-[#3B82F6]" />
                  LinkedIn
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border-subtle)] px-4 py-3.5 text-xs text-[var(--text-secondary)]">
                  <Linkedin className="h-4 w-4 opacity-60" />
                  LinkedIn Unset
                </div>
              )}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            noValidate
            className="card-premium space-y-5 rounded-3xl p-6 sm:p-9 lg:col-span-7"
          >
            {/* Honeypot (hidden from humans) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, fullName: e.target.value }))
                  }
                  className="input-premium"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="input-premium"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                placeholder="What would you like to discuss?"
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                className="input-premium"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Write your message here..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="input-premium resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {statusNote && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3.5 text-xs leading-relaxed ${
                  statusNote.type === "success"
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                    : "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                }`}
              >
                {statusNote.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{statusNote.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="accent-button inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold disabled:opacity-60 sm:w-auto"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
