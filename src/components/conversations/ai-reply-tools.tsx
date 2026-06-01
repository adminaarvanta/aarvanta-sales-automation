"use client";

import { useState } from "react";
import { Bot, Sparkles } from "lucide-react";
import {
  suggestReplyAction,
  triggerAutoRespondAction,
} from "@/lib/actions/ai";
import { Button } from "@/components/ui/button";

export function AiReplyTools({
  conversationId,
  onSuggested,
}: {
  conversationId: string;
  onSuggested: (text: string) => void;
}) {
  const [pending, setPending] = useState<"suggest" | "send" | "auto" | null>(
    null
  );
  const [mode, setMode] = useState<string | null>(null);

  async function handleSuggest() {
    setPending("suggest");
    const result = await suggestReplyAction(conversationId);
    setPending(null);
    if (result.content) {
      onSuggested(result.content);
      setMode(result.mode ?? "demo");
    }
  }

  async function handleAutoSend() {
    setPending("auto");
    await triggerAutoRespondAction(conversationId);
    setPending(null);
    window.location.reload();
  }

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50/80 px-4 py-2">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        disabled={!!pending}
        onClick={handleSuggest}
      >
        <Sparkles className="h-3.5 w-3.5" />
        {pending === "suggest" ? "Thinking…" : "AI suggest reply"}
      </Button>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        disabled={!!pending}
        onClick={handleAutoSend}
      >
        <Bot className="h-3.5 w-3.5" />
        {pending === "auto" ? "Sending…" : "AI auto-reply"}
      </Button>
      {mode && (
        <span className="text-xs text-slate-500">
          Mode: {mode === "openai" ? "OpenAI" : "Demo AI"}
        </span>
      )}
    </div>
  );
}
