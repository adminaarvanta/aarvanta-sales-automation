import { auth } from "@/auth";
import { prisma } from "@/lib/db";

export async function getSessionWorkspace() {
  const session = await auth();
  if (!session?.user?.workspaceId) return null;

  const workspace = await prisma.workspace.findUnique({
    where: { id: session.user.workspaceId },
  });

  return workspace;
}

export async function requireWorkspaceId(): Promise<string> {
  const session = await auth();
  const workspaceId = session?.user?.workspaceId;
  if (!workspaceId) {
    throw new Error("Unauthorized");
  }
  return workspaceId;
}
