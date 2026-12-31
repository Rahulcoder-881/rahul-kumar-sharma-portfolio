import { AdminShell } from "@/components/admin/admin-shell";
import { ExperienceManager } from "@/components/admin/experience-manager";
import { requireAdmin } from "@/lib/auth";
import { getPortfolioData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  const session = await requireAdmin();
  const data = await getPortfolioData();
  return (
    <AdminShell userEmail={session.email}>
      <ExperienceManager initial={data.experience} />
    </AdminShell>
  );
}
