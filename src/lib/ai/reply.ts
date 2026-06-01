import { getOpenAIClient } from "./client";
import type { Lead, Message } from "../types";

function demoSuggestReply(
  lead: Pick<Lead, "name" | "company">,
  lastInbound: string
): string {
  const name = lead.name.split(" ")[0];
  if (/pric|cost|tier|plan/i.test(lastInbound)) {
    return `Hi ${name}, thanks for asking about pricing. We have Starter (£99/mo), Growth (£249/mo), and Enterprise (custom). Happy to book a 15-min demo — does Tuesday or Wednesday work?`;
  }
  if (/demo|call|meet/i.test(lastInbound)) {
    return `Great, ${name}! I'll send a calendar link shortly. Our AI handles WhatsApp and phone follow-ups so you never miss a lead. Any specific goals for your team?`;
  }
  return `Hi ${name}, thanks for your message${lead.company ? ` from ${lead.company}` : ""}. I'm here to help — would you like a quick overview of how our AI agents handle follow-ups and booking?`;
}

export async function suggestReply(input: {
  lead: Pick<Lead, "name" | "company" | "notes" | "status">;
  messages: Pick<Message, "direction" | "content">[];
}): Promise<{ content: string; mode: "openai" | "demo" }> {
  const lastInbound = [...input.messages]
    .reverse()
    .find((m) => m.direction === "inbound");

  if (!lastInbound) {
    return {
      content: `Hi ${input.lead.name.split(" ")[0]}, thanks for reaching out. How can we help you today?`,
      mode: "demo",
    };
  }

  const client = getOpenAIClient();
  if (!client) {
    return {
      content: demoSuggestReply(input.lead, lastInbound.content),
      mode: "demo",
    };
  }

  const transcript = input.messages
    .slice(-8)
    .map((m) => `${m.direction === "inbound" ? "Lead" : "You"}: ${m.content}`)
    .join("\n");

  try {
    const res = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.7,
      max_tokens: 220,
      messages: [
        {
          role: "system",
          content: `You are Maya, a professional WhatsApp sales assistant for FlowReach (AI customer acquisition for UK SMEs). Be concise, warm, and action-oriented. Lead: ${input.lead.name}, company: ${input.lead.company ?? "unknown"}, status: ${input.lead.status}.`,
        },
        {
          role: "user",
          content: `Suggest the next outbound reply.\n\n${transcript}`,
        },
      ],
    });

    const content = res.choices[0]?.message?.content?.trim();
    if (content) return { content, mode: "openai" };
  } catch {
    /* fall through to demo */
  }

  return {
    content: demoSuggestReply(input.lead, lastInbound.content),
    mode: "demo",
  };
}

export async function scoreLeadWithAI(input: {
  name: string;
  company?: string;
  source: string;
  notes?: string;
}): Promise<{ score: number; mode: "openai" | "demo" }> {
  const { scoreLeadHeuristic } = await import("./scoring");
  const heuristic = scoreLeadHeuristic({
    source: input.source as Lead["source"],
    notes: input.notes,
    company: input.company,
  });

  const client = getOpenAIClient();
  if (!client) return { score: heuristic, mode: "demo" };

  try {
    const res = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.2,
      max_tokens: 20,
      messages: [
        {
          role: "system",
          content:
            "Return ONLY an integer 0-100 for B2B lead quality. No explanation.",
        },
        {
          role: "user",
          content: JSON.stringify(input),
        },
      ],
    });
    const raw = res.choices[0]?.message?.content?.trim();
    const parsed = parseInt(raw ?? "", 10);
    if (!Number.isNaN(parsed)) {
      return { score: Math.min(100, Math.max(0, parsed)), mode: "openai" };
    }
  } catch {
    /* heuristic fallback */
  }

  return { score: heuristic, mode: "demo" };
}
