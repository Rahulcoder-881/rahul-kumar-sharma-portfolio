"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[App Error Boundary]", error.digest ?? "unknown");
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-primary)] px-6 text-center">
      <div className="card-premium max-w-md rounded-3xl p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/35 bg-rose-500/12 text-rose-400">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Something Went Wrong
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          An unexpected error occurred while loading this page. No sensitive details were exposed.
        </p>
        {error.digest && (
          <p className="mt-3 font-mono text-xs text-[var(--text-secondary)]/80">
            Reference: {error.digest}
          </p>
        )}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="accent-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Try Again
          </button>
          <Link
            href="/"
            className="ghost-outline-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
