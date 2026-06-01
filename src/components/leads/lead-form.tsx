"use client";

import { useActionState } from "react";
import { addLeadAction } from "@/lib/actions/leads";
import { LEAD_SOURCE_LABELS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";

export function LeadForm({ onSuccess }: { onSuccess?: () => void }) {
  const [state, action, pending] = useActionState(
    async (_prev: { error?: string; success?: boolean } | null, formData: FormData) => {
      const result = await addLeadAction(formData);
      if (result.success) onSuccess?.();
      return result;
    },
    null
  );

  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name *</Label>
          <Input id="name" name="name" required placeholder="Sarah Mitchell" />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" placeholder="BrightPath Education" />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" required placeholder="sarah@company.com" />
        </div>
        <div>
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" name="phone" required placeholder="+44 7700 900000" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="source">Source</Label>
          <Select id="source" name="source" defaultValue="manual">
            {Object.entries(LEAD_SOURCE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea id="notes" name="notes" placeholder="Initial context..." />
        </div>
      </div>

      {state?.error && (
        <p className="text-sm text-red-600">{state.error}</p>
      )}

      <Button type="submit" disabled={pending}>
        {pending ? "Adding…" : "Add lead"}
      </Button>
    </form>
  );
}
