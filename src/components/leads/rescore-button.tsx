"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { rescoreLeadAction } from "@/lib/actions/ai";
import { Button } from "@/components/ui/button";

export function RescoreButton({ leadId }: { leadId: string }) {
  const [pending, setPending] = useState(false);

  async function handleClick() {
    setPending(true);
    await rescoreLeadAction(leadId);
    setPending(false);
    window.location.reload();
  }

  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      disabled={pending}
      onClick={handleClick}
    >
      <Sparkles className="h-3.5 w-3.5" />
      {pending ? "Scoring…" : "AI rescore"}
    </Button>
  );
}
