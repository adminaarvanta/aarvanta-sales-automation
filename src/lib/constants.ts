import type { LeadStatus, LeadSource } from "./types";

export const APP_NAME = "FlowReach";
export const APP_TAGLINE =
  "AI-powered customer acquisition and communication for SMEs";

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  proposal: "Proposal",
  won: "Won",
  lost: "Lost",
};

export const LEAD_STATUS_COLORS: Record<LeadStatus, string> = {
  new: "bg-navy/10 text-navy ring-navy/20",
  contacted: "bg-gold-muted text-gold ring-gold/30",
  qualified: "bg-charcoal/10 text-charcoal ring-charcoal/20",
  proposal: "bg-gold/15 text-[#8a7048] ring-gold/25",
  won: "bg-emerald-500/10 text-emerald-800 ring-emerald-500/25",
  lost: "bg-charcoal-light/10 text-charcoal-light ring-charcoal-light/20",
};

export const LEAD_SOURCE_LABELS: Record<LeadSource, string> = {
  website: "Website",
  whatsapp: "WhatsApp",
  phone: "Phone",
  referral: "Referral",
  campaign: "Campaign",
  manual: "Manual",
};

export const CAMPAIGN_STATUS_LABELS = {
  draft: "Draft",
  active: "Active",
  paused: "Paused",
  completed: "Completed",
} as const;

export const CAMPAIGN_STATUS_COLORS = {
  draft: "bg-charcoal-light/10 text-charcoal-light ring-charcoal-light/20",
  active: "bg-emerald-500/10 text-emerald-800 ring-emerald-500/25",
  paused: "bg-gold-muted text-gold ring-gold/30",
  completed: "bg-navy/10 text-navy ring-navy/20",
} as const;

export const APPOINTMENT_STATUS_LABELS = {
  scheduled: "Scheduled",
  completed: "Completed",
  cancelled: "Cancelled",
  no_show: "No show",
} as const;

export const APPOINTMENT_STATUS_COLORS = {
  scheduled: "bg-navy/10 text-navy ring-navy/20",
  completed: "bg-emerald-500/10 text-emerald-800 ring-emerald-500/25",
  cancelled: "bg-charcoal-light/10 text-charcoal-light ring-charcoal-light/20",
  no_show: "bg-red-500/10 text-red-800 ring-red-500/25",
} as const;

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: "LayoutDashboard" },
  { href: "/dashboard/leads", label: "Leads & CRM", icon: "Users" },
  { href: "/dashboard/conversations", label: "Conversations", icon: "MessageSquare" },
  { href: "/dashboard/campaigns", label: "Campaigns", icon: "Megaphone" },
  { href: "/dashboard/appointments", label: "Appointments", icon: "Calendar" },
  { href: "/dashboard/ai-agents", label: "AI Agents", icon: "Bot" },
  { href: "/dashboard/settings", label: "Settings", icon: "Settings" },
] as const;
