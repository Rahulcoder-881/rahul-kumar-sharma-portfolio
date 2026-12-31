"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Loader2, Lock, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export function LoginForm({
  authConfigured,
  dbConfigured,
}: {
  authConfigured: boolean;
  dbConfigured: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");
  const safeNext =
    nextPath && nextPath.startsWith("/admin") && !nextPath.startsWith("//")
      ? nextPath
      : "/admin";

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        const msg = data.message || "Authentication failed.";
        setError(msg);
        toast.error(msg);
        return;
      }

      toast.success("Welcome back to the Admin Dashboard.");
      router.push(safeNext);
      router.refresh();
    } catch {
      setError("Network error during sign-in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card-premium w-full max-w-md rounded-2xl p-8">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#8B5CF6]">
        <Lock className="h-5 w-5" />
      </div>

      <h1 className="mt-5 text-center text-2xl font-bold tracking-tight text-[var(--text-primary)]">
        Admin Sign In
      </h1>
      <p className="mt-2 text-center text-sm text-[var(--text-secondary)]">
        Protected portfolio content management.
      </p>

      {(!dbConfigured || !authConfigured) && (
        <div className="mt-5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-700 dark:text-amber-200">
          <p className="flex items-center gap-1.5 font-semibold">
            <AlertCircle className="h-4 w-4 shrink-0" />
            Environment Setup Required
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            {!dbConfigured && (
              <li>
                Set <code className="font-mono">DATABASE_URL</code> &amp;{" "}
                <code className="font-mono">DIRECT_URL</code> (Supabase PostgreSQL).
              </li>
            )}
            {!authConfigured && (
              <li>
                Set <code className="font-mono">SESSION_SECRET</code> (32+ random characters).
              </li>
            )}
            <li>
              Bootstrap admin with <code className="font-mono">ADMIN_EMAIL</code>,{" "}
              <code className="font-mono">ADMIN_PASSWORD</code> and{" "}
              <code className="font-mono">npm run db:seed</code>.
            </li>
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Admin Email
          </label>
          <input
            id="admin-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@yourdomain.com"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20"
          />
        </div>

        {error && (
          <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="accent-button inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing In...
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" />
              Sign In
            </>
          )}
        </button>
      </form>
    </div>
  );
}
