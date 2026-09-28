import { requireAdmin } from "@/lib/auth/guards";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminShellCounts } from "@/lib/server/admin";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [{ user }, unreadMessages] = await Promise.all([
    requireAdmin(),
    getAdminShellCounts(),
  ]);

  return (
    <AdminShell name={user.name} email={user.email} unreadMessages={unreadMessages}>
      {children}
    </AdminShell>
  );
}
