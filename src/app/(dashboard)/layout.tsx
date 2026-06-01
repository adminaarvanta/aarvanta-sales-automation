import { Sidebar } from "@/components/dashboard/sidebar";
import { auth } from "@/auth";
import { getSessionWorkspace } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [session, workspace] = await Promise.all([auth(), getSessionWorkspace()]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar
        workspaceName={workspace?.name}
        userName={session?.user?.name ?? session?.user?.email}
      />
      <main className="flex flex-1 flex-col overflow-hidden">{children}</main>
    </div>
  );
}
