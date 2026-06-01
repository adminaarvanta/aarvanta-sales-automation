"use client";

import { toggleAgentAction } from "@/lib/actions/agents";
import { cn } from "@/lib/utils";

export function AgentToggle({
  agentId,
  enabled,
}: {
  agentId: string;
  enabled: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => toggleAgentAction(agentId)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors",
        enabled ? "bg-indigo-600" : "bg-slate-200"
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition",
          enabled ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  );
}
