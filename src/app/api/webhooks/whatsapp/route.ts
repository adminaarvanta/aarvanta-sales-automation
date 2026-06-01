import { NextRequest, NextResponse } from "next/server";
import { ingestInboundMessage } from "@/lib/data/store";
import { maybeAutoRespond } from "@/lib/ai/auto-respond";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const verifyToken =
    process.env.WHATSAPP_VERIFY_TOKEN ?? "flowreach_verify_token";

  if (mode === "subscribe" && token === verifyToken && challenge) {
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const entry = body?.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;
    const message = value?.messages?.[0];

    if (!message?.text?.body) {
      return NextResponse.json({ received: true });
    }

    const contact = value?.contacts?.[0];
    const phone = message.from ?? contact?.wa_id;
    const name = contact?.profile?.name ?? "WhatsApp lead";

    const result = await ingestInboundMessage({
      leadPhone: phone ? `+${phone}` : undefined,
      leadName: name,
      channel: "whatsapp",
      content: message.text.body,
    });

    if (result?.conversationId) {
      await maybeAutoRespond(result.conversationId);
    }

    return NextResponse.json({ received: true, ...result });
  } catch (e) {
    console.error("WhatsApp webhook error:", e);
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}
