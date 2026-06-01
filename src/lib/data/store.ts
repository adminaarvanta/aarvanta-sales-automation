import { prisma } from "@/lib/db";
import { requireWorkspaceId } from "@/lib/auth/session";
import { scoreLeadHeuristic } from "@/lib/ai/scoring";
import type { Lead, LeadStatus } from "../types";
import {
  mapAiAgent,
  mapAppointment,
  mapCampaign,
  mapConversation,
  mapLead,
} from "./mappers";
import { generateId } from "../utils";

export async function getLeads() {
  const workspaceId = await requireWorkspaceId();
  const rows = await prisma.lead.findMany({
    where: { workspaceId },
    orderBy: { updatedAt: "desc" },
  });
  return rows.map(mapLead);
}

export async function getLeadById(id: string) {
  const workspaceId = await requireWorkspaceId();
  const row = await prisma.lead.findFirst({
    where: { id, workspaceId },
  });
  return row ? mapLead(row) : null;
}

export async function createLead(input: {
  name: string;
  email: string;
  phone: string;
  company?: string;
  source: Lead["source"];
  notes?: string;
}) {
  const workspaceId = await requireWorkspaceId();
  const score = scoreLeadHeuristic({
    source: input.source,
    notes: input.notes,
    company: input.company,
  });

  const row = await prisma.lead.create({
    data: {
      workspaceId,
      name: input.name.trim(),
      email: input.email.trim(),
      phone: input.phone.trim(),
      company: input.company?.trim(),
      source: input.source,
      notes: input.notes?.trim() ?? "",
      score,
      tags: "[]",
      status: "new",
    },
  });
  return mapLead(row);
}

export async function updateLeadStatus(id: string, status: LeadStatus) {
  const workspaceId = await requireWorkspaceId();
  const row = await prisma.lead.updateMany({
    where: { id, workspaceId },
    data: { status },
  });
  if (row.count === 0) return null;
  return getLeadById(id);
}

export async function updateLeadScore(id: string, score: number) {
  const workspaceId = await requireWorkspaceId();
  await prisma.lead.updateMany({
    where: { id, workspaceId },
    data: { score: Math.min(100, Math.max(0, Math.round(score))) },
  });
}

export async function getConversations() {
  await requireWorkspaceId();
  const rows = await prisma.conversation.findMany({
    include: { messages: { orderBy: { sentAt: "asc" } } },
    orderBy: { lastMessageAt: "desc" },
  });
  const leadIds = [...new Set(rows.map((r) => r.leadId))];
  const workspaceId = await requireWorkspaceId();
  const leads = await prisma.lead.findMany({
    where: { id: { in: leadIds }, workspaceId },
    select: { id: true },
  });
  const validLeadIds = new Set(leads.map((l) => l.id));
  return rows
    .filter((r) => validLeadIds.has(r.leadId))
    .map(mapConversation);
}

export async function getConversationById(id: string) {
  await requireWorkspaceId();
  const row = await prisma.conversation.findUnique({
    where: { id },
    include: { messages: { orderBy: { sentAt: "asc" } } },
  });
  return row ? mapConversation(row) : null;
}

export async function getCampaigns() {
  const workspaceId = await requireWorkspaceId();
  const rows = await prisma.campaign.findMany({
    where: { workspaceId },
    orderBy: { createdAt: "desc" },
  });
  return rows.map(mapCampaign);
}

export async function updateCampaignStatus(
  id: string,
  status: "draft" | "active" | "paused" | "completed"
) {
  const workspaceId = await requireWorkspaceId();
  await prisma.campaign.updateMany({
    where: { id, workspaceId },
    data: { status },
  });
}

export async function getAppointments() {
  const workspaceId = await requireWorkspaceId();
  const rows = await prisma.appointment.findMany({
    where: { workspaceId },
    orderBy: { scheduledAt: "asc" },
  });
  return rows.map(mapAppointment);
}

export async function createAppointment(input: {
  leadId: string;
  title: string;
  scheduledAt: string;
  durationMinutes: number;
  notes?: string;
}) {
  const workspaceId = await requireWorkspaceId();
  const lead = await prisma.lead.findFirst({
    where: { id: input.leadId, workspaceId },
  });
  if (!lead) return null;

  const row = await prisma.appointment.create({
    data: {
      workspaceId,
      leadId: input.leadId,
      title: input.title.trim(),
      scheduledAt: new Date(input.scheduledAt),
      durationMinutes: input.durationMinutes,
      notes: input.notes?.trim(),
      status: "scheduled",
    },
  });
  return mapAppointment(row);
}

export async function getAiAgents() {
  const workspaceId = await requireWorkspaceId();
  const rows = await prisma.aiAgent.findMany({
    where: { workspaceId },
  });
  return rows.map(mapAiAgent);
}

export async function toggleAiAgent(id: string) {
  const workspaceId = await requireWorkspaceId();
  const agent = await prisma.aiAgent.findFirst({
    where: { id, workspaceId },
  });
  if (!agent) return null;
  const updated = await prisma.aiAgent.update({
    where: { id },
    data: { enabled: !agent.enabled },
  });
  return mapAiAgent(updated);
}

export async function sendReply(conversationId: string, content: string) {
  await requireWorkspaceId();
  const conv = await prisma.conversation.findUnique({
    where: { id: conversationId },
    include: { lead: true },
  });
  if (!conv) return null;

  const message = await prisma.message.create({
    data: {
      conversationId,
      direction: "outbound",
      content,
      channel: conv.channel,
      isAiGenerated: false,
    },
  });

  await prisma.conversation.update({
    where: { id: conversationId },
    data: { lastMessageAt: message.sentAt, unreadCount: 0 },
  });

  await prisma.lead.update({
    where: { id: conv.leadId },
    data: { lastContactAt: message.sentAt, updatedAt: new Date() },
  });

  const full = await getConversationById(conversationId);
  return full
    ? { conversation: full, message: full.messages[full.messages.length - 1] }
    : null;
}

export async function sendAiReply(conversationId: string, content: string) {
  const workspaceId = await requireWorkspaceId();
  const conv = await prisma.conversation.findUnique({
    where: { id: conversationId },
    include: { lead: true },
  });
  if (!conv || conv.lead.workspaceId !== workspaceId) return null;

  const message = await prisma.message.create({
    data: {
      conversationId,
      direction: "outbound",
      content,
      channel: conv.channel,
      isAiGenerated: true,
    },
  });

  await prisma.conversation.update({
    where: { id: conversationId },
    data: { lastMessageAt: message.sentAt, unreadCount: 0 },
  });

  await prisma.lead.update({
    where: { id: conv.leadId },
    data: { lastContactAt: message.sentAt, updatedAt: new Date() },
  });

  const agentType =
    conv.channel === "phone" ? "calling" : conv.channel === "whatsapp" ? "whatsapp" : "follow_up";

  const agent = await prisma.aiAgent.findFirst({
    where: { workspaceId, type: agentType, enabled: true },
  });
  if (agent?.messagesHandled != null) {
    await prisma.aiAgent.update({
      where: { id: agent.id },
      data: { messagesHandled: agent.messagesHandled + 1 },
    });
  }

  return getConversationById(conversationId);
}

export async function ingestInboundMessage(input: {
  leadPhone?: string;
  leadEmail?: string;
  leadName?: string;
  channel: Lead["source"] extends infer _ ? string : string;
  content: string;
  workspaceId?: string;
}) {
  const workspaceId =
    input.workspaceId ?? (await prisma.workspace.findFirst())?.id;
  if (!workspaceId) return null;

  let lead = await prisma.lead.findFirst({
    where: {
      workspaceId,
      OR: [
        ...(input.leadPhone ? [{ phone: input.leadPhone }] : []),
        ...(input.leadEmail ? [{ email: input.leadEmail }] : []),
      ],
    },
  });

  if (!lead) {
    lead = await prisma.lead.create({
      data: {
        workspaceId,
        name: input.leadName ?? "New lead",
        email: input.leadEmail ?? `${generateId("lead")}@inbound.local`,
        phone: input.leadPhone ?? "unknown",
        source:
          input.channel === "phone"
            ? "phone"
            : input.channel === "email"
              ? "website"
              : "whatsapp",
        status: "new",
        score: 40,
        tags: "[]",
      },
    });
  }

  let conv = await prisma.conversation.findFirst({
    where: { leadId: lead.id, channel: input.channel },
  });

  if (!conv) {
    conv = await prisma.conversation.create({
      data: {
        leadId: lead.id,
        channel: input.channel,
        unreadCount: 0,
      },
    });
  }

  const message = await prisma.message.create({
    data: {
      conversationId: conv.id,
      direction: "inbound",
      content: input.content,
      channel: input.channel,
    },
  });

  await prisma.conversation.update({
    where: { id: conv.id },
    data: {
      lastMessageAt: message.sentAt,
      unreadCount: { increment: 1 },
    },
  });

  await prisma.lead.update({
    where: { id: lead.id },
    data: { lastContactAt: message.sentAt, updatedAt: new Date() },
  });

  return { leadId: lead.id, conversationId: conv.id, messageId: message.id };
}

export async function getDashboardStats() {
  const workspaceId = await requireWorkspaceId();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [leads, conversations, appointments, campaigns] = await Promise.all([
    prisma.lead.findMany({ where: { workspaceId } }),
    prisma.conversation.findMany({
      where: { lead: { workspaceId } },
    }),
    prisma.appointment.findMany({ where: { workspaceId } }),
    prisma.campaign.findMany({ where: { workspaceId } }),
  ]);

  const newLeadsToday = leads.filter((l) => l.createdAt >= today).length;
  const qualifiedLeads = leads.filter(
    (l) => l.status === "qualified" || l.status === "proposal"
  ).length;
  const activeConversations = conversations.filter((c) => c.unreadCount > 0).length;

  const weekStart = new Date(today);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());

  const appointmentsThisWeek = appointments.filter((a) => {
    const d = new Date(a.scheduledAt);
    return d >= weekStart && a.status === "scheduled";
  }).length;

  const activeCampaigns = campaigns.filter((c) => c.status === "active");
  const totalSent = activeCampaigns.reduce((s, c) => s + c.sent, 0);
  const totalReplied = activeCampaigns.reduce((s, c) => s + c.replied, 0);
  const campaignReplyRate =
    totalSent > 0 ? Math.round((totalReplied / totalSent) * 100) : 0;

  return {
    totalLeads: leads.length,
    newLeadsToday,
    qualifiedLeads,
    activeConversations,
    appointmentsThisWeek,
    campaignReplyRate,
    avgResponseMinutes: 4,
  };
}

export async function getIntegrationStatus() {
  return {
    openai: !!process.env.OPENAI_API_KEY?.trim(),
    twilio: !!(
      process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim()
    ),
    whatsapp: !!process.env.WHATSAPP_ACCESS_TOKEN?.trim(),
  };
}
