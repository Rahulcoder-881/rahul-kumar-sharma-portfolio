import { AdminShell } from "@/components/admin/admin-shell";
import { ProjectsManager } from "@/components/admin/projects-manager";
import { requireAdmin } from "@/lib/auth";
import { getPortfolioData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const session = await requireAdmin();
  const data = await getPortfolioData();
  return (
    <AdminShell userEmail={session.email}>
      <ProjectsManager initial={data.projects} />
    </AdminShell>
  );
}
