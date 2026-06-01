import type {
  AiAgent,
  Appointment,
  Campaign,
  Conversation,
  Lead,
  Message,
} from "../types";

type DbLead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  status: string;
  source: string;
  score: number;
  tags: string;
  notes: string;
  assignedTo: string | null;
  lastContactAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

type DbMessage = {
  id: string;
  conversationId: string;
  direction: string;
  content: string;
  channel: string;
  sentAt: Date;
  isAiGenerated: boolean;
};

type DbConversation = {
  id: string;
  leadId: string;
  channel: string;
  lastMessageAt: Date;
  unreadCount: number;
  messages: DbMessage[];
};

export function mapLead(row: DbLead): Lead {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company ?? undefined,
    status: row.status as Lead["status"],
    source: row.source as Lead["source"],
    score: row.score,
    tags: JSON.parse(row.tags || "[]") as string[],
    notes: row.notes,
    assignedTo: row.assignedTo ?? undefined,
    lastContactAt: row.lastContactAt?.toISOString(),
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function mapMessage(row: DbMessage): Message {
  return {
    id: row.id,
    conversationId: row.conversationId,
    direction: row.direction as Message["direction"],
    content: row.content,
    channel: row.channel as Message["channel"],
    sentAt: row.sentAt.toISOString(),
    isAiGenerated: row.isAiGenerated,
  };
}

export function mapConversation(row: DbConversation): Conversation {
  return {
    id: row.id,
    leadId: row.leadId,
    channel: row.channel as Conversation["channel"],
    lastMessageAt: row.lastMessageAt.toISOString(),
    unreadCount: row.unreadCount,
    messages: row.messages.map(mapMessage).sort(
      (a, b) => new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime()
    ),
  };
}

export function mapCampaign(row: {
  id: string;
  name: string;
  status: string;
  channel: string;
  audience: string;
  sent: number;
  opened: number;
  replied: number;
  scheduledAt: Date | null;
  createdAt: Date;
}): Campaign {
  return {
    id: row.id,
    name: row.name,
    status: row.status as Campaign["status"],
    channel: row.channel as Campaign["channel"],
    audience: row.audience,
    sent: row.sent,
    opened: row.opened,
    replied: row.replied,
    scheduledAt: row.scheduledAt?.toISOString(),
    createdAt: row.createdAt.toISOString(),
  };
}

export function mapAppointment(row: {
  id: string;
  leadId: string;
  title: string;
  scheduledAt: Date;
  durationMinutes: number;
  status: string;
  notes: string | null;
}): Appointment {
  return {
    id: row.id,
    leadId: row.leadId,
    title: row.title,
    scheduledAt: row.scheduledAt.toISOString(),
    durationMinutes: row.durationMinutes,
    status: row.status as Appointment["status"],
    notes: row.notes ?? undefined,
  };
}

export function mapAiAgent(row: {
  id: string;
  name: string;
  type: string;
  enabled: boolean;
  description: string;
  callsHandled: number | null;
  messagesHandled: number | null;
}): AiAgent {
  return {
    id: row.id,
    name: row.name,
    type: row.type as AiAgent["type"],
    enabled: row.enabled,
    description: row.description,
    callsHandled: row.callsHandled ?? undefined,
    messagesHandled: row.messagesHandled ?? undefined,
  };
}
