"use server";

import { revalidatePath } from "next/cache";
import { toggleAiAgent } from "@/lib/data/store";

export async function toggleAgentAction(agentId: string) {
  await toggleAiAgent(agentId);
  revalidatePath("/dashboard/ai-agents");
}
