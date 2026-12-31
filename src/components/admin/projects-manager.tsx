"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteProjectAction, saveProjectAction } from "@/actions/admin";
import { Badge } from "@/components/ui/primitives";
import { parseCsvList, slugify } from "@/lib/utils";
import {
  PROJECT_CATEGORY_LABELS,
  type ProjectCategoryValue,
  type ProjectDTO,
} from "@/types/portfolio";

const EMPTY: ProjectDTO = {
  id: "",
  slug: "",
  title: "",
  shortDescription: "",
  fullDescription: "",
  category: "WEB_DEVELOPMENT",
  techStack: [],
  features: [],
  thumbnailUrl: "/images/project-web-platform.jpg",
  githubUrl: "",
  liveUrl: "",
  isFeatured: false,
  isTemplate: false,
  sortOrder: 0,
};

export function ProjectsManager({ initial }: { initial: ProjectDTO[] }) {
  const router = useRouter();
  const [editing, setEditing] = React.useState<ProjectDTO | null>(null);
  const [techInput, setTechInput] = React.useState("");
  const [featInput, setFeatInput] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  function openNew() {
    setEditing({ ...EMPTY, sortOrder: initial.length + 1 });
    setTechInput("");
    setFeatInput("");
  }

  function openEdit(p: ProjectDTO) {
    setEditing({ ...p });
    setTechInput(p.techStack.join(", "));
    setFeatInput(p.features.join("\n"));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setBusy(true);
    try {
      const res = await saveProjectAction({
        id: editing.id || undefined,
        title: editing.title,
        slug: editing.slug || slugify(editing.title),
        shortDescription: editing.shortDescription,
        fullDescription: editing.fullDescription,
        category: editing.category,
        techStack: parseCsvList(techInput),
        features: featInput.split("\n").map((l) => l.trim()).filter(Boolean),
        thumbnailUrl: editing.thumbnailUrl || null,
        githubUrl: editing.githubUrl || null,
        liveUrl: editing.liveUrl || null,
        isFeatured: editing.isFeatured,
        isTemplate: editing.isTemplate,
        sortOrder: editing.sortOrder,
      });
      if (res.success) {
        toast.success(res.message);
        setEditing(null);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Network error while saving project.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project?")) return;
    setBusy(true);
    try {
      const res = await deleteProjectAction(id);
      if (res.success) {
        toast.success(res.message);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Network error while deleting project.");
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
          <h1 className="text-2xl font-bold tracking-tight">Manage Projects</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Add, edit, categorize, feature, or remove portfolio projects.
          </p>
        </div>
        <button type="button" onClick={openNew} className="accent-button inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold">
          <Plus className="h-4 w-4" />
          New Project
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card-premium space-y-4 rounded-2xl p-6">
          <h2 className="text-lg font-semibold">
            {editing.id ? "Edit Project" : "Create Project"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={inputClass} placeholder="Project Title" required value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })} />
            <input className={inputClass} placeholder="url-slug" required value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
            <select className={inputClass} value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value as ProjectCategoryValue })}>
              {Object.entries(PROJECT_CATEGORY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <input className={inputClass} type="number" placeholder="Sort order" value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })} />
          </div>
          <input className={inputClass} placeholder="Short description" required value={editing.shortDescription} onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })} />
          <textarea className={inputClass} rows={4} placeholder="Full project overview & architecture details" required value={editing.fullDescription} onChange={(e) => setEditing({ ...editing, fullDescription: e.target.value })} />
          <input className={inputClass} placeholder="Tech stack (comma separated: Next.js, TypeScript, Prisma)" value={techInput} onChange={(e) => setTechInput(e.target.value)} />
          <textarea className={inputClass} rows={3} placeholder="Main features (one per line)" value={featInput} onChange={(e) => setFeatInput(e.target.value)} />
          <div className="grid gap-4 sm:grid-cols-3">
            <input className={inputClass} placeholder="Thumbnail URL or /images/..." value={editing.thumbnailUrl ?? ""} onChange={(e) => setEditing({ ...editing, thumbnailUrl: e.target.value })} />
            <input className={inputClass} placeholder="GitHub Repo URL" value={editing.githubUrl ?? ""} onChange={(e) => setEditing({ ...editing, githubUrl: e.target.value })} />
            <input className={inputClass} placeholder="Live Demo URL" value={editing.liveUrl ?? ""} onChange={(e) => setEditing({ ...editing, liveUrl: e.target.value })} />
          </div>
          <div className="flex flex-wrap gap-5 text-sm">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={editing.isFeatured} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} className="accent-[#8B5CF6]" />
              Featured
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={editing.isTemplate} onChange={(e) => setEditing({ ...editing, isTemplate: e.target.checked })} className="accent-[#8B5CF6]" />
              Mark as Editable Sample
            </label>
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={busy} className="accent-button inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Project
            </button>
            <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4">
        {initial.map((p) => (
          <div key={p.id} className="card-premium flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold">{p.title}</h3>
                <Badge variant="blue">{PROJECT_CATEGORY_LABELS[p.category]}</Badge>
                {p.isFeatured && <Badge variant="accent">Featured</Badge>}
                {p.isTemplate && <Badge variant="amber">Sample</Badge>}
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">{p.shortDescription}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => openEdit(p)} className="rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium hover:border-[var(--border-strong)]">
                Edit
              </button>
              <button type="button" disabled={busy} onClick={() => handleDelete(p.id)} className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-400 hover:bg-rose-500/20" aria-label={`Delete ${p.title}`}>
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
