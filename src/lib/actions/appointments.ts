"use server";

import { revalidatePath } from "next/cache";
import { createAppointment } from "@/lib/data/store";

export async function addAppointmentAction(formData: FormData) {
  const leadId = formData.get("leadId") as string;
  const title = formData.get("title") as string;
  const scheduledAt = formData.get("scheduledAt") as string;
  const durationMinutes = parseInt(
    (formData.get("durationMinutes") as string) || "30",
    10
  );
  const notes = (formData.get("notes") as string) || undefined;

  if (!leadId || !title?.trim() || !scheduledAt) {
    return { error: "Lead, title, and date are required." };
  }

  const apt = await createAppointment({
    leadId,
    title,
    scheduledAt,
    durationMinutes,
    notes,
  });

  if (!apt) return { error: "Could not create appointment." };

  revalidatePath("/dashboard/appointments");
  revalidatePath("/dashboard");
  return { success: true };
}
