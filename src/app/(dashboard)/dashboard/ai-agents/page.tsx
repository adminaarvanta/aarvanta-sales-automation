import { Bot, MessageSquare, Phone } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/header";
import { AgentToggle } from "@/components/ai-agents/agent-toggle";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody } from "@/components/ui/card";
import { getAiAgents } from "@/lib/data/store";
import type { AiAgent } from "@/lib/types";

const typeConfig: Record<
  AiAgent["type"],
  { label: string; icon: typeof Bot; color: string }
> = {
  calling: {
    label: "Voice",
    icon: Phone,
    color: "bg-violet-500/15 text-violet-700",
  },
  whatsapp: {
    label: "WhatsApp",
    icon: MessageSquare,
    color: "bg-emerald-500/15 text-emerald-800",
  },
  follow_up: {
    label: "Follow-up",
    icon: Bot,
    color: "bg-indigo-500/15 text-indigo-800",
  },
};

export default async function AiAgentsPage() {
  const agents = await getAiAgents();
  const enabledCount = agents.filter((a) => a.enabled).length;

  return (
    <>
      <DashboardHeader
        title="AI Agents"
        description="Configure calling, WhatsApp, and follow-up automation for your workspace."
      />
      <div className="flex-1 overflow-y-auto p-8">
        <p className="mb-6 text-sm text-slate-600">
          <span className="font-semibold text-emerald-600">
            {enabledCount} of {agents.length}
          </span>{" "}
          agents active · Integrations (Twilio, WhatsApp Business API) connect
          in Settings
        </p>

        <div className="grid gap-4 lg:grid-cols-2">
          {agents.map((agent) => {
            const config = typeConfig[agent.type];
            const Icon = config.icon;
            const handled =
              agent.callsHandled ?? agent.messagesHandled ?? 0;

            return (
              <Card key={agent.id}>
                <CardBody className="py-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${config.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-slate-900">
                            {agent.name}
                          </h3>
                          <Badge className={config.color}>{config.label}</Badge>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {agent.description}
                        </p>
                        {handled > 0 && (
                          <p className="mt-3 text-xs font-medium text-slate-500">
                            {agent.type === "calling"
                              ? `${handled.toLocaleString()} calls handled`
                              : `${handled.toLocaleString()} messages handled`}
                          </p>
                        )}
                      </div>
                    </div>
                    <AgentToggle agentId={agent.id} enabled={agent.enabled} />
                  </div>
                  <p className="mt-4 text-xs text-slate-400">
                    {agent.enabled
                      ? "Agent is live and processing inbound traffic."
                      : "Enable to start handling conversations."}
                  </p>
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
}

export const metadata = { title: "AI Agents" };
