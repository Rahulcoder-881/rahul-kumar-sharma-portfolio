import { AdminShell } from "@/components/admin/admin-shell";
import { EducationManager } from "@/components/admin/education-manager";
import { requireAdmin } from "@/lib/auth";
import { getPortfolioData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminEducationPage() {
  const session = await requireAdmin();
  const data = await getPortfolioData();
  return (
    <AdminShell userEmail={session.email}>
      <EducationManager initial={data.education} />
    </AdminShell>
  );
}
