import type { LeadSource } from "../types";

export function scoreLeadHeuristic(input: {
  source: LeadSource;
  notes?: string;
  company?: string;
}) {
  let score = 30;
  const sourceBoost: Record<LeadSource, number> = {
    referral: 25,
    phone: 15,
    whatsapp: 12,
    website: 8,
    campaign: 5,
    manual: 0,
  };
  score += sourceBoost[input.source] ?? 0;
  if (input.company?.trim()) score += 10;
  if (input.notes && input.notes.length > 40) score += 8;
  return Math.min(100, score);
}
