"use server";

import { revalidatePath } from "next/cache";
import { sendReply } from "@/lib/data/store";

export async function sendMessageAction(conversationId: string, content: string) {
  if (!content?.trim()) {
    return { error: "Message cannot be empty." };
  }
  await sendReply(conversationId, content.trim());
  revalidatePath("/dashboard/conversations");
  revalidatePath("/dashboard");
  return { success: true };
}
