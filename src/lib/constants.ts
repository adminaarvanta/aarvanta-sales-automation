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
  new: "bg-sky-500/15 text-sky-700 ring-sky-500/30",
  contacted: "bg-amber-500/15 text-amber-800 ring-amber-500/30",
  qualified: "bg-violet-500/15 text-violet-800 ring-violet-500/30",
  proposal: "bg-indigo-500/15 text-indigo-800 ring-indigo-500/30",
  won: "bg-emerald-500/15 text-emerald-800 ring-emerald-500/30",
  lost: "bg-slate-500/15 text-slate-600 ring-slate-500/30",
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
  draft: "bg-slate-500/15 text-slate-600 ring-slate-500/30",
  active: "bg-emerald-500/15 text-emerald-800 ring-emerald-500/30",
  paused: "bg-amber-500/15 text-amber-800 ring-amber-500/30",
  completed: "bg-indigo-500/15 text-indigo-800 ring-indigo-500/30",
} as const;

export const APPOINTMENT_STATUS_LABELS = {
  scheduled: "Scheduled",
  completed: "Completed",
  cancelled: "Cancelled",
  no_show: "No show",
} as const;

export const APPOINTMENT_STATUS_COLORS = {
  scheduled: "bg-sky-500/15 text-sky-700 ring-sky-500/30",
  completed: "bg-emerald-500/15 text-emerald-800 ring-emerald-500/30",
  cancelled: "bg-slate-500/15 text-slate-600 ring-slate-500/30",
  no_show: "bg-rose-500/15 text-rose-800 ring-rose-500/30",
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
