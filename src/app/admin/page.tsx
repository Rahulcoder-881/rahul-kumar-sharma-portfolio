import Link from "next/link";
import {
  AlertCircle,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  FolderKanban,
  GraduationCap,
  Mail,
} from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/auth";
import { getAdminStats } from "@/lib/data";
import { isResendConfigured, isUpstashConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const session = await requireAdmin();
  const stats = await getAdminStats();
  const emailConfigured = isResendConfigured();
  const upstashConfigured = isUpstashConfigured();

  const cards = [
    { label: "Projects", count: stats.projects, href: "/admin/projects", icon: FolderKanban },
    { label: "Skills", count: stats.skills, href: "/admin/skills", icon: Code2 },
    { label: "Education", count: stats.education, href: "/admin/education", icon: GraduationCap },
    { label: "Experience / Journey", count: stats.experience, href: "/admin/experience", icon: Briefcase },
    { label: "Certifications", count: stats.certifications, href: "/admin/certifications", icon: Award },
    {
      label: "Messages",
      count: `${stats.messages} (${stats.unreadMessages} unread)`,
      href: "/admin/messages",
      icon: Mail,
    },
  ];

  return (
    <AdminShell userEmail={session.email}>
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Manage portfolio content, projects, skills, credentials, and incoming messages.
        </p>

        {/* Service health status */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card-premium flex items-center gap-3 rounded-2xl p-4">
            {stats.dbConfigured && !stats.dbError ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            ) : (
              <AlertCircle className={`h-5 w-5 ${stats.dbError ? "text-rose-400" : "text-amber-400"}`} />
            )}
            <div>
              <p className="text-sm font-semibold">Supabase PostgreSQL</p>
              <p className="text-xs text-[var(--text-secondary)]">
                {!stats.dbConfigured
                  ? "DATABASE_URL not configured"
                  : stats.dbError
                  ? "Connection error — check DATABASE_URL"
                  : "Connected via Prisma"}
              </p>
            </div>
          </div>

          <div className="card-premium flex items-center gap-3 rounded-2xl p-4">
            {emailConfigured ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-400" />
            )}
            <div>
              <p className="text-sm font-semibold">Resend Email Delivery</p>
              <p className="text-xs text-[var(--text-secondary)]">
                {emailConfigured ? "Configured for notifications" : "RESEND_API_KEY not configured"}
              </p>
            </div>
          </div>

          <div className="card-premium flex items-center gap-3 rounded-2xl p-4">
            {upstashConfigured ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-400" />
            )}
            <div>
              <p className="text-sm font-semibold">Distributed Rate Limit</p>
              <p className="text-xs text-[var(--text-secondary)]">
                {upstashConfigured
                  ? "Upstash Redis active"
                  : "Using in-memory fallback"}
              </p>
            </div>
          </div>
        </div>

        {/* Stat cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="card-premium group rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--text-secondary)]">
                    {card.label}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/12 text-[#8B5CF6] transition group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
                  {card.count}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </AdminShell>
  );
}
