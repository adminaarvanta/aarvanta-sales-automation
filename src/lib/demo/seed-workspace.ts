import type { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { DEMO_EMAIL, DEMO_PASSWORD } from "./constants";
import { prisma } from "@/lib/db";

const now = new Date();
const daysAgo = (n: number) =>
  new Date(now.getTime() - n * 24 * 60 * 60 * 1000);

async function seedDemoData(client: PrismaClient) {
  const workspace = await client.workspace.create({
    data: {
      name: "Demo Organisation",
      timezone: "Europe/London",
    },
  });

  await client.user.create({
    data: {
      email: DEMO_EMAIL,
      name: "Demo User",
      passwordHash: await bcrypt.hash(DEMO_PASSWORD, 10),
      workspaceId: workspace.id,
    },
  });

  const leads = await Promise.all(
    [
      {
        name: "Sarah Mitchell",
        email: "sarah.m@brightpath.edu",
        phone: "+44 7700 900123",
        company: "BrightPath Education",
        status: "qualified",
        source: "whatsapp",
        score: 82,
        tags: JSON.stringify(["education", "uk"]),
        notes:
          "Interested in student visa consultancy package. Follow up on pricing.",
        assignedTo: "Demo User",
        lastContactAt: daysAgo(0),
        createdAt: daysAgo(2),
      },
      {
        name: "James Okonkwo",
        email: "j.okonkwo@harborrealty.co.uk",
        phone: "+44 7700 900456",
        company: "Harbor Realty",
        status: "contacted",
        source: "website",
        score: 64,
        tags: JSON.stringify(["real-estate"]),
        notes: "Requested viewing for 2-bed flat in Manchester.",
        lastContactAt: daysAgo(1),
        createdAt: daysAgo(4),
      },
      {
        name: "Dr. Priya Sharma",
        email: "priya@wellnessclinic.uk",
        phone: "+44 7700 900789",
        company: "Wellness Clinic",
        status: "new",
        source: "campaign",
        score: 45,
        tags: JSON.stringify(["clinic", "healthcare"]),
        notes: "",
        createdAt: daysAgo(0),
      },
      {
        name: "Marcus Chen",
        email: "marcus@fitforge.gym",
        phone: "+44 7700 900321",
        company: "FitForge Gym",
        status: "proposal",
        source: "phone",
        score: 91,
        tags: JSON.stringify(["gym", "high-value"]),
        notes: "AI calling demo completed. Sent proposal for annual plan.",
        assignedTo: "Demo User",
        lastContactAt: daysAgo(0),
        createdAt: daysAgo(7),
      },
      {
        name: "Elena Vasquez",
        email: "elena@globalmove.imm",
        phone: "+44 7700 900654",
        company: "GlobalMove Immigration",
        status: "won",
        source: "referral",
        score: 95,
        tags: JSON.stringify(["immigration", "enterprise"]),
        notes: "Signed annual contract. Onboarding scheduled.",
        assignedTo: "Demo User",
        lastContactAt: daysAgo(3),
        createdAt: daysAgo(14),
      },
    ].map((lead) =>
      client.lead.create({
        data: { ...lead, workspaceId: workspace.id },
      })
    )
  );

  const [sarah, , , marcus] = leads;

  const conv1 = await client.conversation.create({
    data: {
      leadId: sarah.id,
      channel: "whatsapp",
      lastMessageAt: daysAgo(0),
      unreadCount: 1,
    },
  });

  await client.message.createMany({
    data: [
      {
        conversationId: conv1.id,
        direction: "inbound",
        content:
          "Hi, I saw your ad about AI lead follow-up. Can you help our consultancy?",
        channel: "whatsapp",
        sentAt: daysAgo(2),
      },
      {
        conversationId: conv1.id,
        direction: "outbound",
        content:
          "Hello Sarah! Absolutely — we help education consultancies automate WhatsApp and phone follow-ups. Would you like a quick demo?",
        channel: "whatsapp",
        sentAt: daysAgo(2),
        isAiGenerated: true,
      },
      {
        conversationId: conv1.id,
        direction: "inbound",
        content: "Yes please. What are your pricing tiers?",
        channel: "whatsapp",
        sentAt: daysAgo(0),
      },
    ],
  });

  const conv2 = await client.conversation.create({
    data: {
      leadId: marcus.id,
      channel: "whatsapp",
      lastMessageAt: daysAgo(0),
      unreadCount: 0,
    },
  });

  await client.message.create({
    data: {
      conversationId: conv2.id,
      direction: "outbound",
      content:
        "Hi Marcus — your AI calling trial results are ready. 47 leads contacted, 12 appointments booked.",
      channel: "whatsapp",
      sentAt: daysAgo(0),
      isAiGenerated: true,
    },
  });

  const conv3 = await client.conversation.create({
    data: {
      leadId: leads[1].id,
      channel: "email",
      lastMessageAt: daysAgo(1),
      unreadCount: 0,
    },
  });

  await client.message.create({
    data: {
      conversationId: conv3.id,
      direction: "inbound",
      content: "Can someone call me about the Manchester property listing?",
      channel: "email",
      sentAt: daysAgo(1),
    },
  });

  await client.campaign.createMany({
    data: [
      {
        workspaceId: workspace.id,
        name: "UK Immigration Firms — WhatsApp Intro",
        status: "active",
        channel: "whatsapp",
        audience: "Immigration consultancies (London & Birmingham)",
        sent: 240,
        opened: 198,
        replied: 67,
        createdAt: daysAgo(10),
      },
      {
        workspaceId: workspace.id,
        name: "Clinic Re-engagement — Missed Calls",
        status: "active",
        channel: "phone",
        audience: "Healthcare clinics with missed inbound calls",
        sent: 89,
        opened: 72,
        replied: 31,
        createdAt: daysAgo(5),
      },
      {
        workspaceId: workspace.id,
        name: "Gym Trial — AI Follow-up Sequence",
        status: "draft",
        channel: "whatsapp",
        audience: "Fitness studios — trial signups",
        sent: 0,
        opened: 0,
        replied: 0,
        scheduledAt: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
        createdAt: daysAgo(1),
      },
    ],
  });

  await client.appointment.createMany({
    data: [
      {
        workspaceId: workspace.id,
        leadId: sarah.id,
        title: "Product demo — BrightPath Education",
        scheduledAt: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
        durationMinutes: 30,
        status: "scheduled",
        notes: "Zoom link to be sent 1h before",
      },
      {
        workspaceId: workspace.id,
        leadId: marcus.id,
        title: "Contract review — FitForge Gym",
        scheduledAt: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000),
        durationMinutes: 45,
        status: "scheduled",
      },
      {
        workspaceId: workspace.id,
        leadId: leads[4].id,
        title: "Onboarding kickoff — GlobalMove",
        scheduledAt: daysAgo(2),
        durationMinutes: 60,
        status: "completed",
      },
    ],
  });

  await client.aiAgent.createMany({
    data: [
      {
        workspaceId: workspace.id,
        name: "Alex — Outbound Caller",
        type: "calling",
        enabled: true,
        description:
          "Qualifies inbound leads, books appointments, and handles missed-call callbacks.",
        callsHandled: 312,
      },
      {
        workspaceId: workspace.id,
        name: "Maya — WhatsApp Assistant",
        type: "whatsapp",
        enabled: true,
        description:
          "Responds within 60 seconds, answers FAQs, and escalates hot leads to your team.",
        messagesHandled: 1847,
      },
      {
        workspaceId: workspace.id,
        name: "Follow-up Engine",
        type: "follow_up",
        enabled: true,
        description:
          "Sends personalized follow-ups after 24h, 72h, and 7 days of no response.",
        messagesHandled: 520,
      },
      {
        workspaceId: workspace.id,
        name: "Campaign Voice Agent",
        type: "calling",
        enabled: false,
        description: "Outbound voice campaigns for event and gym promotions.",
        callsHandled: 0,
      },
    ],
  });
}

export async function resetAndSeedDemo(client: PrismaClient = prisma) {
  await client.message.deleteMany();
  await client.conversation.deleteMany();
  await client.appointment.deleteMany();
  await client.campaign.deleteMany();
  await client.aiAgent.deleteMany();
  await client.lead.deleteMany();
  await client.user.deleteMany();
  await client.workspace.deleteMany();
  await seedDemoData(client);
}

/** Creates demo user + sample data on first demo login (e.g. empty Vercel DB). */
export async function ensureDemoWorkspace(client: PrismaClient = prisma) {
  const existing = await client.user.findUnique({
    where: { email: DEMO_EMAIL },
  });
  if (existing) return existing;

  await seedDemoData(client);

  return client.user.findUniqueOrThrow({
    where: { email: DEMO_EMAIL },
  });
}
