"use client";

import { useActionState, useState } from "react";
import { Plus, X } from "lucide-react";
import { addAppointmentAction } from "@/lib/actions/appointments";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import type { Lead } from "@/lib/types";

export function AddAppointmentDialog({ leads }: { leads: Lead[] }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(
    async (_prev: { error?: string; success?: boolean } | null, formData: FormData) => {
      const result = await addAppointmentAction(formData);
      if (result.success) setOpen(false);
      return result;
    },
    null
  );

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)}>
        <Plus className="h-4 w-4" />
        Book appointment
      </Button>
    );
  }

  const defaultDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const defaultLocal = new Date(
    defaultDate.getTime() - defaultDate.getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 16);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-900">Book appointment</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form action={action} className="space-y-4 p-5">
          <div>
            <Label htmlFor="leadId">Lead *</Label>
            <Select id="leadId" name="leadId" required defaultValue={leads[0]?.id}>
              {leads.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="title">Title *</Label>
            <Input id="title" name="title" required placeholder="Product demo" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="scheduledAt">Date & time *</Label>
              <Input
                id="scheduledAt"
                name="scheduledAt"
                type="datetime-local"
                required
                defaultValue={defaultLocal}
              />
            </div>
            <div>
              <Label htmlFor="durationMinutes">Duration (min)</Label>
              <Input
                id="durationMinutes"
                name="durationMinutes"
                type="number"
                defaultValue={30}
                min={15}
                step={15}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" name="notes" placeholder="Zoom link, context…" />
          </div>
          {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : "Create appointment"}
          </Button>
        </form>
      </div>
    </div>
  );
}
