export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "proposal"
  | "won"
  | "lost";

export type LeadSource =
  | "website"
  | "whatsapp"
  | "phone"
  | "referral"
  | "campaign"
  | "manual";

export type Channel = "whatsapp" | "phone" | "email" | "sms";

export type CampaignStatus = "draft" | "active" | "paused" | "completed";

export type AppointmentStatus = "scheduled" | "completed" | "cancelled" | "no_show";

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  status: LeadStatus;
  source: LeadSource;
  score: number;
  tags: string[];
  notes: string;
  assignedTo?: string;
  lastContactAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  direction: "inbound" | "outbound";
  content: string;
  channel: Channel;
  sentAt: string;
  isAiGenerated?: boolean;
}

export interface Conversation {
  id: string;
  leadId: string;
  channel: Channel;
  lastMessageAt: string;
  unreadCount: number;
  messages: Message[];
}

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  channel: Channel;
  audience: string;
  sent: number;
  opened: number;
  replied: number;
  scheduledAt?: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  leadId: string;
  title: string;
  scheduledAt: string;
  durationMinutes: number;
  status: AppointmentStatus;
  notes?: string;
}

export interface AiAgent {
  id: string;
  name: string;
  type: "calling" | "whatsapp" | "follow_up";
  enabled: boolean;
  description: string;
  callsHandled?: number;
  messagesHandled?: number;
}

export interface DashboardStats {
  totalLeads: number;
  newLeadsToday: number;
  qualifiedLeads: number;
  activeConversations: number;
  appointmentsThisWeek: number;
  campaignReplyRate: number;
  avgResponseMinutes: number;
}

export interface AppData {
  leads: Lead[];
  conversations: Conversation[];
  campaigns: Campaign[];
  appointments: Appointment[];
  aiAgents: AiAgent[];
}
