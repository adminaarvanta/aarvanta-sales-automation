import Link from "next/link";
import { DashboardHeader } from "@/components/dashboard/header";
import { ReplyForm } from "@/components/conversations/reply-form";
import { Badge } from "@/components/ui/badge";
import { getConversations, getLeads } from "@/lib/data/store";
import { formatRelative, cn } from "@/lib/utils";
import { Bot, MessageCircle } from "lucide-react";

export default async function ConversationsPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id: selectedId } = await searchParams;
  const [conversations, leads] = await Promise.all([
    getConversations(),
    getLeads(),
  ]);

  const activeConv =
    conversations.find((c) => c.id === selectedId) ?? conversations[0];

  return (
    <>
      <DashboardHeader
        title="Conversations"
        description="Unified WhatsApp, phone, and email threads with AI-assisted replies."
      />
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-80 shrink-0 overflow-y-auto border-r border-slate-200/80 bg-white">
          <ul>
            {conversations.map((conv) => {
              const lead = leads.find((l) => l.id === conv.leadId);
              const last = conv.messages[conv.messages.length - 1];
              const isActive = conv.id === activeConv?.id;

              return (
                <li key={conv.id}>
                  <Link
                    href={`/dashboard/conversations?id=${conv.id}`}
                    className={cn(
                      "block border-b border-slate-50 px-4 py-3.5 transition-colors",
                      isActive && "bg-indigo-50/50"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">{lead?.name}</p>
                      {conv.unreadCount > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-xs font-medium text-white">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {last?.content}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge className="capitalize bg-slate-100 text-slate-600 ring-slate-200 text-[10px]">
                        {conv.channel}
                      </Badge>
                      <span className="text-[10px] text-slate-400">
                        {formatRelative(conv.lastMessageAt)}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>

        <section className="flex flex-1 flex-col bg-white">
          {activeConv ? (
            <>
              <div className="border-b border-slate-100 px-6 py-4">
                <p className="font-semibold text-slate-900">
                  {leads.find((l) => l.id === activeConv.leadId)?.name}
                </p>
                <p className="text-sm text-slate-500 capitalize">
                  {activeConv.channel} · AI follow-up enabled
                </p>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {activeConv.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex",
                      msg.direction === "outbound" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm",
                        msg.direction === "outbound"
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-100 text-slate-800"
                      )}
                    >
                      {msg.isAiGenerated && (
                        <span className="mb-1 flex items-center gap-1 text-[10px] opacity-80">
                          <Bot className="h-3 w-3" /> AI
                        </span>
                      )}
                      {msg.content}
                      <p
                        className={cn(
                          "mt-1 text-[10px]",
                          msg.direction === "outbound"
                            ? "text-indigo-200"
                            : "text-slate-400"
                        )}
                      >
                        {formatRelative(msg.sentAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <ReplyForm conversationId={activeConv.id} />
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center text-slate-400">
              <MessageCircle className="h-12 w-12" />
              <p className="mt-2 text-sm">No conversations yet</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

export const metadata = { title: "Conversations" };
