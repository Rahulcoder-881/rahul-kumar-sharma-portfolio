"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteEducationAction, saveEducationAction } from "@/actions/admin";
import { Badge } from "@/components/ui/primitives";
import { parseCsvList } from "@/lib/utils";
import type { EducationDTO } from "@/types/portfolio";

const EMPTY: EducationDTO = {
  id: "",
  institution: "",
  degree: "",
  course: "",
  academicYear: "",
  coursework: [],
  achievements: [],
  isTemplate: false,
  sortOrder: 0,
};

export function EducationManager({ initial }: { initial: EducationDTO[] }) {
  const router = useRouter();
  const [editing, setEditing] = React.useState<EducationDTO | null>(null);
  const [courseworkText, setCourseworkText] = React.useState("");
  const [achievementsText, setAchievementsText] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  function openEdit(e: EducationDTO) {
    setEditing({ ...e });
    setCourseworkText(e.coursework.join(", "));
    setAchievementsText(e.achievements.join("\n"));
  }

  async function handleSave(ev: React.FormEvent) {
    ev.preventDefault();
    if (!editing) return;
    setBusy(true);
    try {
      const res = await saveEducationAction({
        id: editing.id || undefined,
        institution: editing.institution,
        degree: editing.degree,
        course: editing.course || null,
        academicYear: editing.academicYear,
        coursework: parseCsvList(courseworkText),
        achievements: achievementsText.split("\n").map((l) => l.trim()).filter(Boolean),
        isTemplate: editing.isTemplate,
        sortOrder: editing.sortOrder,
      });
      if (res.success) {
        toast.success(res.message);
        setEditing(null);
        router.refresh();
      } else toast.error(res.message);
    } catch {
      toast.error("Network error while saving education entry.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this education entry?")) return;
    setBusy(true);
    try {
      const res = await deleteEducationAction(id);
      if (res.success) {
        toast.success(res.message);
        router.refresh();
      } else toast.error(res.message);
    } catch {
      toast.error("Network error while deleting education entry.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#8B5CF6] focus:outline-none";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Manage Education</h1>
          <p className="text-sm text-[var(--text-secondary)]">Keep academic records accurate and up to date.</p>
        </div>
        <button type="button" onClick={() => { setEditing({ ...EMPTY, sortOrder: initial.length + 1 }); setCourseworkText(""); setAchievementsText(""); }} className="accent-button inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold">
          <Plus className="h-4 w-4" />
          Add Education
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card-premium space-y-4 rounded-2xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={inputClass} placeholder="Institution Name" required value={editing.institution} onChange={(e) => setEditing({ ...editing, institution: e.target.value })} />
            <input className={inputClass} placeholder="Degree" required value={editing.degree} onChange={(e) => setEditing({ ...editing, degree: e.target.value })} />
            <input className={inputClass} placeholder="Course / Major" value={editing.course ?? ""} onChange={(e) => setEditing({ ...editing, course: e.target.value })} />
            <input className={inputClass} placeholder="Academic Year (e.g. 2022 – 2026)" required value={editing.academicYear} onChange={(e) => setEditing({ ...editing, academicYear: e.target.value })} />
          </div>
          <input className={inputClass} placeholder="Relevant coursework (comma separated)" value={courseworkText} onChange={(e) => setCourseworkText(e.target.value)} />
          <textarea className={inputClass} rows={3} placeholder="Academic achievements (one per line)" value={achievementsText} onChange={(e) => setAchievementsText(e.target.value)} />
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={editing.isTemplate} onChange={(e) => setEditing({ ...editing, isTemplate: e.target.checked })} className="accent-[#8B5CF6]" />
            Mark as editable placeholder
          </label>
          <div className="flex gap-3">
            <button type="submit" disabled={busy} className="accent-button inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save
            </button>
            <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid gap-4">
        {initial.map((e) => (
          <div key={e.id} className="card-premium flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold">{e.degree}</h3>
                <Badge variant="blue">{e.academicYear}</Badge>
                {e.isTemplate && <Badge variant="amber">Editable</Badge>}
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">{e.institution}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => openEdit(e)} className="rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-xs">Edit</button>
              <button type="button" disabled={busy} onClick={() => handleDelete(e.id)} className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-400" aria-label="Delete education entry">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
