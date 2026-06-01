"use client";

import { useActionState, useState } from "react";
import { sendMessageAction } from "@/lib/actions/conversations";
import { sendAiReplyAction } from "@/lib/actions/ai";
import { AiReplyTools } from "./ai-reply-tools";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";

export function ReplyForm({ conversationId }: { conversationId: string }) {
  const [content, setContent] = useState("");

  const [state, action, pending] = useActionState(
    async (_prev: { error?: string } | null, formData: FormData) => {
      const text = formData.get("content") as string;
      const result = await sendMessageAction(conversationId, text);
      if (!result?.error) setContent("");
      return result;
    },
    null
  );

  async function sendAsAi() {
    if (!content.trim()) return;
    await sendAiReplyAction(conversationId, content.trim());
    setContent("");
    window.location.reload();
  }

  return (
    <div className="border-t border-slate-100">
      <AiReplyTools
        conversationId={conversationId}
        onSuggested={(text) => setContent(text)}
      />
      <form action={action} className="flex gap-3 p-4">
        <Textarea
          name="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Type a reply…"
          className="min-h-[44px] flex-1 resize-none"
          rows={2}
          required
        />
        <div className="flex flex-col gap-2 self-end">
          <Button type="submit" disabled={pending}>
            {pending ? "…" : "Send"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={pending || !content.trim()}
            onClick={sendAsAi}
          >
            Send as AI
          </Button>
        </div>
        {state?.error && (
          <p className="absolute bottom-0 text-xs text-red-600">{state.error}</p>
        )}
      </form>
    </div>
  );
}
