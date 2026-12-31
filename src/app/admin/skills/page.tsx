import { AdminShell } from "@/components/admin/admin-shell";
import { SkillsManager } from "@/components/admin/skills-manager";
import { requireAdmin } from "@/lib/auth";
import { getAdminSkills } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminSkillsPage() {
  const session = await requireAdmin();
  const skills = await getAdminSkills();
  return (
    <AdminShell userEmail={session.email}>
      <SkillsManager initial={skills} />
    </AdminShell>
  );
}
