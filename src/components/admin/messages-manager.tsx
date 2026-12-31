"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Mail, ShieldAlert, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteMessageAction, updateMessageStatusAction } from "@/actions/admin";
import { Badge } from "@/components/ui/primitives";
import { formatShortDate } from "@/lib/utils";
import type { ContactMessageDTO, MessageStatusValue } from "@/types/portfolio";

export function MessagesManager({
  messages,
  dbConfigured,
  dbError = false,
}: {
  messages: ContactMessageDTO[];
  dbConfigured: boolean;
  dbError?: boolean;
}) {
  const router = useRouter();
  const [busyId, setBusyId] = React.useState<string | null>(null);

  async function setStatus(id: string, status: MessageStatusValue) {
    setBusyId(id);
    try {
      const res = await updateMessageStatusAction({ id, status });
      if (res.success) {
        toast.success(res.message);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Network error while updating message.");
    } finally {
      setBusyId(null);
    }
  }

  async function remove(id: string) {
    if (!confirm("Permanently delete this message?")) return;
    setBusyId(id);
    try {
      const res = await deleteMessageAction(id);
      if (res.success) {
        toast.success(res.message);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Network error while deleting message.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Contact Messages</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Review inquiries stored in Supabase PostgreSQL, flag spam, and remove unwanted entries.
        </p>
      </div>

      {dbError && (
        <div className="card-premium flex items-start gap-3 rounded-2xl border-rose-500/35 bg-rose-500/10 p-5 text-sm text-rose-400">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            Unable to query contact messages from PostgreSQL. Verify your <code className="font-mono">DATABASE_URL</code>, network access, and Prisma schema migrations.
          </p>
        </div>
      )}

      {!dbConfigured && (
        <div className="card-premium flex items-start gap-3 rounded-2xl border-amber-500/35 bg-amber-500/10 p-5 text-sm text-amber-700 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            Supabase PostgreSQL is not configured yet (<code className="font-mono">DATABASE_URL</code>). Configure your database in <code className="font-mono">.env</code> to persist and manage contact messages.
          </p>
        </div>
      )}

      {messages.length === 0 ? (
        <div className="card-premium flex flex-col items-center justify-center rounded-2xl p-12 text-center">
          <Mail className="h-9 w-9 text-[var(--text-secondary)] opacity-60" />
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            No contact messages yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <article key={msg.id} className="card-premium rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold">{msg.subject}</h3>
                    <Badge
                      variant={
                        msg.status === "UNREAD"
                          ? "accent"
                          : msg.status === "SPAM"
                          ? "amber"
                          : "emerald"
                      }
                    >
                      {msg.status}
                    </Badge>
                    {msg.emailSent && <Badge variant="blue">Email Delivered</Badge>}
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {msg.fullName} ·{" "}
                    <a href={`mailto:${msg.email}`} className="hover:text-[#8B5CF6]">
                      {msg.email}
                    </a>{" "}
                    · {formatShortDate(msg.createdAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busyId === msg.id}
                    onClick={() => setStatus(msg.id, "READ")}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-3 py-1.5 text-xs hover:border-[var(--border-strong)]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    Read
                  </button>
                  <button
                    type="button"
                    disabled={busyId === msg.id}
                    onClick={() => setStatus(msg.id, "SPAM")}
                    className="inline-flex items-center gap-1 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-500"
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Spam
                  </button>
                  <button
                    type="button"
                    disabled={busyId === msg.id}
                    onClick={() => remove(msg.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-400"
                    aria-label={`Delete message from ${msg.fullName}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {msg.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
