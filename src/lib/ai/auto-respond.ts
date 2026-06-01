import { prisma } from "@/lib/db";
import { suggestReply } from "./reply";
import { sendAiReply } from "@/lib/data/store";
import { mapLead } from "@/lib/data/mappers";

export async function maybeAutoRespond(conversationId: string) {
  const conv = await prisma.conversation.findUnique({
    where: { id: conversationId },
    include: {
      messages: { orderBy: { sentAt: "asc" } },
      lead: true,
    },
  });
  if (!conv) return null;

  const whatsappAgent = await prisma.aiAgent.findFirst({
    where: {
      workspaceId: conv.lead.workspaceId,
      type: "whatsapp",
      enabled: true,
    },
  });

  if (!whatsappAgent || conv.channel !== "whatsapp") return null;

  const last = conv.messages[conv.messages.length - 1];
  if (!last || last.direction !== "inbound") return null;

  const { content } = await suggestReply({
    lead: mapLead(conv.lead),
    messages: conv.messages.map((m) => ({
      direction: m.direction as "inbound" | "outbound",
      content: m.content,
    })),
  });

  return sendAiReply(conversationId, content);
}
