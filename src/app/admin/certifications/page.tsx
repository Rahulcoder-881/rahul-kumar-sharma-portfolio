import { AdminShell } from "@/components/admin/admin-shell";
import { CertificationsManager } from "@/components/admin/certifications-manager";
import { requireAdmin } from "@/lib/auth";
import { getPortfolioData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminCertificationsPage() {
  const session = await requireAdmin();
  const data = await getPortfolioData();
  return (
    <AdminShell userEmail={session.email}>
      <CertificationsManager initial={data.certifications} />
    </AdminShell>
  );
}
