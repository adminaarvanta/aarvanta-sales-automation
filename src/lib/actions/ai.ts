"use server";

import { revalidatePath } from "next/cache";
import { getConversationById, getLeadById, sendAiReply, updateLeadScore } from "@/lib/data/store";
import { suggestReply, scoreLeadWithAI } from "@/lib/ai/reply";
import { maybeAutoRespond } from "@/lib/ai/auto-respond";

export async function suggestReplyAction(conversationId: string) {
  const conv = await getConversationById(conversationId);
  if (!conv) return { error: "Conversation not found." };

  const lead = await getLeadById(conv.leadId);
  if (!lead) return { error: "Lead not found." };

  const result = await suggestReply({
    lead,
    messages: conv.messages,
  });

  return { content: result.content, mode: result.mode };
}

export async function sendAiReplyAction(conversationId: string, content: string) {
  if (!content?.trim()) return { error: "Message cannot be empty." };
  await sendAiReply(conversationId, content.trim());
  revalidatePath("/dashboard/conversations");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function rescoreLeadAction(leadId: string) {
  const lead = await getLeadById(leadId);
  if (!lead) return { error: "Lead not found." };

  const result = await scoreLeadWithAI({
    name: lead.name,
    company: lead.company,
    source: lead.source,
    notes: lead.notes,
  });

  await updateLeadScore(leadId, result.score);
  revalidatePath(`/dashboard/leads/${leadId}`);
  revalidatePath("/dashboard/leads");
  return { score: result.score, mode: result.mode };
}

export async function triggerAutoRespondAction(conversationId: string) {
  await maybeAutoRespond(conversationId);
  revalidatePath("/dashboard/conversations");
  revalidatePath("/dashboard");
  return { success: true };
}
