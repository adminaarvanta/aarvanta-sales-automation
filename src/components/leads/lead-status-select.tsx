"use client";

import { updateLeadStatusAction } from "@/lib/actions/leads";
import { LEAD_STATUS_LABELS } from "@/lib/constants";
import type { LeadStatus } from "@/lib/types";
import { Select } from "@/components/ui/input";

export function LeadStatusSelect({
  leadId,
  currentStatus,
}: {
  leadId: string;
  currentStatus: LeadStatus;
}) {
  return (
    <Select
      defaultValue={currentStatus}
      onChange={(e) =>
        updateLeadStatusAction(leadId, e.target.value as LeadStatus)
      }
      className="w-40"
    >
      {Object.entries(LEAD_STATUS_LABELS).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </Select>
  );
}
