"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteSkillAction, saveSkillAction } from "@/actions/admin";
import { Badge } from "@/components/ui/primitives";
import {
  SKILL_CATEGORY_LABELS,
  type SkillCategoryValue,
  type SkillDTO,
} from "@/types/portfolio";

const EMPTY: SkillDTO = {
  id: "",
  name: "",
  category: "PROGRAMMING_LANGUAGES",
  description: "",
  proficiency: "",
  iconKey: "code",
  isVisible: true,
  sortOrder: 0,
};

export function SkillsManager({ initial }: { initial: SkillDTO[] }) {
  const router = useRouter();
  const [editing, setEditing] = React.useState<SkillDTO | null>(null);
  const [busy, setBusy] = React.useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setBusy(true);
    try {
      const res = await saveSkillAction({
        ...editing,
        id: editing.id || undefined,
        proficiency: editing.proficiency || null,
      });
      if (res.success) {
        toast.success(res.message);
        setEditing(null);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Network error while saving skill.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this skill?")) return;
    setBusy(true);
    try {
      const res = await deleteSkillAction(id);
      if (res.success) {
        toast.success(res.message);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Network error while removing skill.");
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
          <h1 className="text-2xl font-bold tracking-tight">Manage Skills</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Display only technologies you actually know. No arbitrary percentage ratings.
          </p>
        </div>
        <button type="button" onClick={() => setEditing({ ...EMPTY, sortOrder: initial.length + 1 })} className="accent-button inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold">
          <Plus className="h-4 w-4" />
          Add Skill
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card-premium space-y-4 rounded-2xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={inputClass} placeholder="Technology Name" required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            <select className={inputClass} value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value as SkillCategoryValue })}>
              {Object.entries(SKILL_CATEGORY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <input className={inputClass} placeholder="Optional proficiency label (e.g. Working Knowledge)" value={editing.proficiency ?? ""} onChange={(e) => setEditing({ ...editing, proficiency: e.target.value })} />
            <input className={inputClass} placeholder="Icon key (code, terminal, database, server, globe)" value={editing.iconKey} onChange={(e) => setEditing({ ...editing, iconKey: e.target.value })} />
          </div>
          <input className={inputClass} placeholder="Short description" required value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={editing.isVisible}
              onChange={(e) => setEditing({ ...editing, isVisible: e.target.checked })}
              className="accent-[#8B5CF6]"
            />
            Visible on public portfolio
          </label>
          <div className="flex items-center gap-3">
            <button type="submit" disabled={busy} className="accent-button inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Skill
            </button>
            <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {initial.map((s) => (
          <div key={s.id} className="card-premium flex items-center justify-between gap-3 rounded-2xl p-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-sm">{s.name}</span>
                <Badge>{SKILL_CATEGORY_LABELS[s.category]}</Badge>
                {!s.isVisible && <Badge variant="amber">Hidden</Badge>}
              </div>
              <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">{s.description}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button type="button" onClick={() => setEditing({ ...s })} className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs">Edit</button>
              <button type="button" disabled={busy} onClick={() => handleDelete(s.id)} className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-400" aria-label={`Delete ${s.name}`}>
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
