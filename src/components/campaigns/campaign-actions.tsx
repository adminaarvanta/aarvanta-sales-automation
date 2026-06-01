"use client";

import { setCampaignStatusAction } from "@/lib/actions/campaigns";
import { Button } from "@/components/ui/button";
import type { CampaignStatus } from "@/lib/types";

export function CampaignActions({
  campaignId,
  status,
}: {
  campaignId: string;
  status: CampaignStatus;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {status === "draft" && (
        <Button
          type="button"
          size="sm"
          onClick={() => setCampaignStatusAction(campaignId, "active")}
        >
          Activate
        </Button>
      )}
      {status === "active" && (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setCampaignStatusAction(campaignId, "paused")}
        >
          Pause
        </Button>
      )}
      {status === "paused" && (
        <Button
          type="button"
          size="sm"
          onClick={() => setCampaignStatusAction(campaignId, "active")}
        >
          Resume
        </Button>
      )}
      {(status === "active" || status === "paused") && (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setCampaignStatusAction(campaignId, "completed")}
        >
          Complete
        </Button>
      )}
    </div>
  );
}
