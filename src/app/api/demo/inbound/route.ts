import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { ingestInboundMessage } from "@/lib/data/store";
import { maybeAutoRespond } from "@/lib/ai/auto-respond";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.workspaceId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const content = body?.content as string | undefined;
  const channel = (body?.channel as string) ?? "whatsapp";
  const leadPhone = body?.leadPhone as string | undefined;
  const leadName = body?.leadName as string | undefined;

  if (!content?.trim()) {
    return NextResponse.json({ error: "content is required" }, { status: 400 });
  }

  const result = await ingestInboundMessage({
    workspaceId: session.user.workspaceId,
    leadPhone,
    leadName,
    channel,
    content: content.trim(),
  });

  if (result?.conversationId && channel === "whatsapp") {
    await maybeAutoRespond(result.conversationId);
  }

  return NextResponse.json({ ok: true, ...result });
}
