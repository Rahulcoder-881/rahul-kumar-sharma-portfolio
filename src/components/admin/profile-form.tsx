"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { updateProfileAction } from "@/actions/admin";
import type { ProfileDTO } from "@/types/portfolio";

export function ProfileForm({ initial }: { initial: ProfileDTO }) {
  const router = useRouter();
  const [form, setForm] = React.useState(initial);
  const [saving, setSaving] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateProfileAction({
        fullName: form.fullName,
        brandLogo: form.brandLogo,
        professionalTitle: form.professionalTitle,
        headline: form.headline,
        shortIntro: form.shortIntro,
        heroDescription: form.heroDescription,
        aboutDescription: form.aboutDescription,
        journeySummary: form.journeySummary,
        goalsSummary: form.goalsSummary,
        approachSummary: form.approachSummary,
        location: form.location,
        email: form.email,
        phone: form.phone,
        githubUrl: form.githubUrl,
        linkedinUrl: form.linkedinUrl,
        instagramUrl: form.instagramUrl,
        googleSkillsUrl: form.googleSkillsUrl,
        resumeUrl: form.resumeUrl,
        profileImageUrl: form.profileImageUrl,
        isAvailable: form.isAvailable,
        availabilityLabel: form.availabilityLabel,
        experienceMode: form.experienceMode === "experience" ? "experience" : "journey",
      });
      if (res.success) {
        toast.success(res.message);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Network error while saving profile.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]";

  return (
    <form onSubmit={handleSubmit} className="card-premium space-y-5 rounded-2xl p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Full Name</label>
          <input className={inputClass} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Brand Logo</label>
          <input className={inputClass} value={form.brandLogo} onChange={(e) => setForm({ ...form, brandLogo: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Professional Title</label>
          <input className={inputClass} value={form.professionalTitle} onChange={(e) => setForm({ ...form, professionalTitle: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Experience Section Mode</label>
          <select
            className={inputClass}
            value={form.experienceMode}
            onChange={(e) => setForm({ ...form, experienceMode: e.target.value })}
          >
            <option value="journey">My Learning Journey (no fabricated jobs)</option>
            <option value="experience">Experience &amp; Journey</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Headline</label>
        <input className={inputClass} value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} />
      </div>
      <div>
        <label className={labelClass}>Short Intro</label>
        <textarea rows={2} className={inputClass} value={form.shortIntro} onChange={(e) => setForm({ ...form, shortIntro: e.target.value })} />
      </div>
      <div>
        <label className={labelClass}>Hero Description</label>
        <textarea rows={2} className={inputClass} value={form.heroDescription} onChange={(e) => setForm({ ...form, heroDescription: e.target.value })} />
      </div>
      <div>
        <label className={labelClass}>About Description</label>
        <textarea rows={3} className={inputClass} value={form.aboutDescription} onChange={(e) => setForm({ ...form, aboutDescription: e.target.value })} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelClass}>Journey Summary</label>
          <textarea rows={3} className={inputClass} value={form.journeySummary} onChange={(e) => setForm({ ...form, journeySummary: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Goals Summary</label>
          <textarea rows={3} className={inputClass} value={form.goalsSummary} onChange={(e) => setForm({ ...form, goalsSummary: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Problem Solving Approach</label>
          <textarea rows={3} className={inputClass} value={form.approachSummary} onChange={(e) => setForm({ ...form, approachSummary: e.target.value })} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Location</label>
          <input className={inputClass} value={form.location ?? ""} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Professional Email</label>
          <input className={inputClass} value={form.email ?? ""} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Phone Number</label>
          <input className={inputClass} value={form.phone ?? ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>GitHub URL</label>
          <input className={inputClass} value={form.githubUrl ?? ""} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>LinkedIn URL</label>
          <input className={inputClass} value={form.linkedinUrl ?? ""} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Instagram URL</label>
          <input className={inputClass} value={form.instagramUrl ?? ""} onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Google Skills Profile URL</label>
          <input
            className={inputClass}
            placeholder="https://www.cloudskillsboost.google/public_profiles/..."
            value={form.googleSkillsUrl ?? ""}
            onChange={(e) => setForm({ ...form, googleSkillsUrl: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass}>Resume PDF Path or URL</label>
          <input className={inputClass} value={form.resumeUrl ?? ""} onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })} />
        </div>
        <div>
          <label className={labelClass}>Profile Image Path or URL</label>
          <input className={inputClass} value={form.profileImageUrl ?? ""} onChange={(e) => setForm({ ...form, profileImageUrl: e.target.value })} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-5">
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            checked={form.isAvailable}
            onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
            className="h-4 w-4 rounded accent-[#8B5CF6]"
          />
          Show confirmed availability badge in Hero
        </label>
        <input
          className="max-w-xs rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs"
          value={form.availabilityLabel}
          onChange={(e) => setForm({ ...form, availabilityLabel: e.target.value })}
        />
      </div>

      <button type="submit" disabled={saving} className="accent-button inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold disabled:opacity-60">
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        Save Profile
      </button>
    </form>
  );
}
