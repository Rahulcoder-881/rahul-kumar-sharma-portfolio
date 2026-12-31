import { AdminShell } from "@/components/admin/admin-shell";
import { MessagesManager } from "@/components/admin/messages-manager";
import { requireAdmin } from "@/lib/auth";
import { getAdminMessages } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const session = await requireAdmin();
  const { messages, dbConfigured, dbError } = await getAdminMessages();
  return (
    <AdminShell userEmail={session.email}>
      <MessagesManager
        messages={messages}
        dbConfigured={dbConfigured}
        dbError={dbError}
      />
    </AdminShell>
  );
}
