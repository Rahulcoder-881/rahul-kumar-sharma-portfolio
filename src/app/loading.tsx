export default function Loading() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-primary)] px-6"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="relative flex items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-2 border-[var(--border-subtle)] border-t-[#8B5CF6] border-r-[#3B82F6]" />
        <span className="absolute font-mono text-sm font-bold tracking-wider text-[var(--text-primary)]">
          R.
        </span>
      </div>
      <p className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)]">
        Loading experience
      </p>
    </div>
  );
}
