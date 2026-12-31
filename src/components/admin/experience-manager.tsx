"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteExperienceAction, saveExperienceAction } from "@/actions/admin";
import { Badge } from "@/components/ui/primitives";
import {
  EXPERIENCE_TYPE_LABELS,
  type ExperienceDTO,
  type ExperienceTypeValue,
} from "@/types/portfolio";

const EMPTY: ExperienceDTO = {
  id: "",
  title: "",
  organization: "",
  period: "",
  type: "LEARNING",
  description: "",
  highlights: [],
  isTemplate: false,
  sortOrder: 0,
};

export function ExperienceManager({ initial }: { initial: ExperienceDTO[] }) {
  const router = useRouter();
  const [editing, setEditing] = React.useState<ExperienceDTO | null>(null);
  const [highlightsText, setHighlightsText] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  function openEdit(item: ExperienceDTO) {
    setEditing({ ...item });
    setHighlightsText(item.highlights.join("\n"));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setBusy(true);
    try {
      const res = await saveExperienceAction({
        id: editing.id || undefined,
        title: editing.title,
        organization: editing.organization || null,
        period: editing.period,
        type: editing.type,
        description: editing.description,
        highlights: highlightsText.split("\n").map((l) => l.trim()).filter(Boolean),
        isTemplate: editing.isTemplate,
        sortOrder: editing.sortOrder,
      });
      if (res.success) {
        toast.success(res.message);
        setEditing(null);
        router.refresh();
      } else toast.error(res.message);
    } catch {
      toast.error("Network error while saving entry.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this entry?")) return;
    setBusy(true);
    try {
      const res = await deleteExperienceAction(id);
      if (res.success) {
        toast.success(res.message);
        router.refresh();
      } else toast.error(res.message);
    } catch {
      toast.error("Network error while deleting entry.");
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
          <h1 className="text-2xl font-bold tracking-tight">Experience &amp; Learning Journey</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Add genuine internships, freelance work, roles, or learning milestones.
          </p>
        </div>
        <button type="button" onClick={() => { setEditing({ ...EMPTY, sortOrder: initial.length + 1 }); setHighlightsText(""); }} className="accent-button inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold">
          <Plus className="h-4 w-4" />
          Add Entry
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card-premium space-y-4 rounded-2xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={inputClass} placeholder="Title / Milestone" required value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
            <input className={inputClass} placeholder="Organization (optional)" value={editing.organization ?? ""} onChange={(e) => setEditing({ ...editing, organization: e.target.value })} />
            <input className={inputClass} placeholder="Period (e.g. Ongoing or Jan 2026 – Present)" required value={editing.period} onChange={(e) => setEditing({ ...editing, period: e.target.value })} />
            <select className={inputClass} value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value as ExperienceTypeValue })}>
              {Object.entries(EXPERIENCE_TYPE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <textarea className={inputClass} rows={3} placeholder="Description" required value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
          <textarea className={inputClass} rows={3} placeholder="Key highlights (one per line)" value={highlightsText} onChange={(e) => setHighlightsText(e.target.value)} />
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
        {initial.map((item) => (
          <div key={item.id} className="card-premium flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold">{item.title}</h3>
                <Badge variant="accent">{EXPERIENCE_TYPE_LABELS[item.type]}</Badge>
                <Badge>{item.period}</Badge>
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.description}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => openEdit(item)} className="rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-xs">Edit</button>
              <button type="button" disabled={busy} onClick={() => handleDelete(item.id)} className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-400" aria-label="Delete experience entry">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
