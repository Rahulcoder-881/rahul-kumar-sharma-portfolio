"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Award, Loader2, Plus, RefreshCw, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteCertificationAction, saveCertificationAction } from "@/actions/admin";
import { Badge } from "@/components/ui/primitives";
import type { CertificationDTO } from "@/types/portfolio";

const EMPTY: CertificationDTO = {
  id: "",
  name: "",
  organization: "",
  issueDate: "",
  imageUrl: "",
  verifyUrl: "",
  isTemplate: false,
  sortOrder: 0,
};

export function CertificationsManager({ initial }: { initial: CertificationDTO[] }) {
  const router = useRouter();
  const [editing, setEditing] = React.useState<CertificationDTO | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [credlyInput, setCredlyInput] = React.useState("");
  const [syncingCredly, setSyncingCredly] = React.useState(false);

  async function handleCredlySync(e: React.FormEvent) {
    e.preventDefault();
    if (!credlyInput.trim()) return;
    setSyncingCredly(true);
    try {
      const res = await fetch("/api/credly/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credlyInput: credlyInput.trim() }),
      });
      const payload = (await res.json()) as { success?: boolean; message?: string };
      if (res.ok && payload.success) {
        toast.success(payload.message || "Credly badges synced.");
        router.refresh();
      } else {
        toast.error(payload.message || "Unable to sync Credly badges.");
      }
    } catch {
      toast.error("Network error while contacting Credly sync endpoint.");
    } finally {
      setSyncingCredly(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setBusy(true);
    try {
      const res = await saveCertificationAction({
        id: editing.id || undefined,
        name: editing.name,
        organization: editing.organization,
        issueDate: editing.issueDate,
        imageUrl: editing.imageUrl || null,
        verifyUrl: editing.verifyUrl || null,
        isTemplate: editing.isTemplate,
        sortOrder: editing.sortOrder,
      });
      if (res.success) {
        toast.success(res.message);
        setEditing(null);
        router.refresh();
      } else toast.error(res.message);
    } catch {
      toast.error("Network error while saving certification.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this certification?")) return;
    setBusy(true);
    try {
      const res = await deleteCertificationAction(id);
      if (res.success) {
        toast.success(res.message);
        router.refresh();
      } else toast.error(res.message);
    } catch {
      toast.error("Network error while deleting certification.");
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
          <h1 className="text-2xl font-bold tracking-tight">Manage Certifications</h1>
          <p className="text-sm text-[var(--text-secondary)]">Display only genuine certificates and verified credentials.</p>
        </div>
        <button type="button" onClick={() => setEditing({ ...EMPTY, sortOrder: initial.length + 1 })} className="accent-button inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold">
          <Plus className="h-4 w-4" />
          Add Certificate
        </button>
      </div>

      <form
        onSubmit={handleCredlySync}
        className="card-premium flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label
            htmlFor="credly-input"
            className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5CF6]"
          >
            <Award className="h-3.5 w-3.5" />
            Sync Skill Badges from Credly
          </label>
          <input
            id="credly-input"
            type="text"
            required
            placeholder="Credly username or https://www.credly.com/users/your-handle"
            value={credlyInput}
            onChange={(e) => setCredlyInput(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
            Imports verified badges from your public Credly profile and removes placeholder entries. You can also set <code className="font-mono">CREDLY_USERNAME</code> in <code className="font-mono">.env</code>.
          </p>
        </div>
        <button
          type="submit"
          disabled={syncingCredly}
          className="accent-button inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold disabled:opacity-60"
        >
          {syncingCredly ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <RefreshCw className="h-3.5 w-3.5" />
          )}
          Sync Credly
        </button>
      </form>

      {editing && (
        <form onSubmit={handleSave} className="card-premium space-y-4 rounded-2xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={inputClass} placeholder="Certificate Name" required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            <input className={inputClass} placeholder="Issuing Organization" required value={editing.organization} onChange={(e) => setEditing({ ...editing, organization: e.target.value })} />
            <input className={inputClass} placeholder="Issue Date" required value={editing.issueDate} onChange={(e) => setEditing({ ...editing, issueDate: e.target.value })} />
            <input className={inputClass} placeholder="Verification URL" value={editing.verifyUrl ?? ""} onChange={(e) => setEditing({ ...editing, verifyUrl: e.target.value })} />
          </div>
          <input className={inputClass} placeholder="Certificate Image URL (optional)" value={editing.imageUrl ?? ""} onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })} />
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
        {initial.map((c) => (
          <div key={c.id} className="card-premium flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold">{c.name}</h3>
                {c.isTemplate && <Badge variant="amber">Placeholder</Badge>}
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {c.organization} · {c.issueDate}
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setEditing({ ...c })} className="rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-xs">Edit</button>
              <button type="button" disabled={busy} onClick={() => handleDelete(c.id)} className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-400" aria-label="Delete certificate">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
