"use server";

import { revalidatePath } from "next/cache";
import {
  createLead,
  updateLeadStatus,
  updateLeadScore,
} from "@/lib/data/store";
import { scoreLeadWithAI } from "@/lib/ai/reply";
import type { LeadSource, LeadStatus } from "@/lib/types";

export async function addLeadAction(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const company = (formData.get("company") as string) || undefined;
  const source = (formData.get("source") as LeadSource) || "manual";
  const notes = (formData.get("notes") as string) || undefined;

  if (!name?.trim() || !email?.trim() || !phone?.trim()) {
    return { error: "Name, email, and phone are required." };
  }

  const lead = await createLead({ name, email, phone, company, source, notes });
  const scored = await scoreLeadWithAI({
    name: lead.name,
    company: lead.company,
    source: lead.source,
    notes: lead.notes,
  });
  await updateLeadScore(lead.id, scored.score);
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/leads");
  return { success: true };
}

export async function updateLeadStatusAction(leadId: string, status: LeadStatus) {
  await updateLeadStatus(leadId, status);
  revalidatePath("/dashboard/leads");
  revalidatePath(`/dashboard/leads/${leadId}`);
  revalidatePath("/dashboard");
}
