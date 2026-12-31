import { AdminShell } from "@/components/admin/admin-shell";
import { ProfileForm } from "@/components/admin/profile-form";
import { requireAdmin } from "@/lib/auth";
import { getPortfolioData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const session = await requireAdmin();
  const data = await getPortfolioData();

  return (
    <AdminShell userEmail={session.email}>
      <h1 className="text-2xl font-bold tracking-tight">Profile &amp; Brand Settings</h1>
      <p className="mt-1 mb-6 text-sm text-[var(--text-secondary)]">
        Update personal information, links, resume PDF path, photo, and availability status.
      </p>
      <ProfileForm initial={data.profile} />
    </AdminShell>
  );
}
