"use server";

import { revalidatePath } from "next/cache";
import { updateCampaignStatus } from "@/lib/data/store";
import type { CampaignStatus } from "@/lib/types";

export async function setCampaignStatusAction(
  campaignId: string,
  status: CampaignStatus
) {
  await updateCampaignStatus(campaignId, status);
  revalidatePath("/dashboard/campaigns");
  revalidatePath("/dashboard");
}
