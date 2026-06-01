import { NextRequest, NextResponse } from "next/server";
import { ingestInboundMessage } from "@/lib/data/store";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const from = formData.get("From")?.toString();
    const body = formData.get("Body")?.toString();

    if (!body) {
      return new NextResponse("<Response></Response>", {
        headers: { "Content-Type": "text/xml" },
      });
    }

    await ingestInboundMessage({
      leadPhone: from,
      channel: "phone",
      content: body,
    });

    return new NextResponse(
      `<?xml version="1.0" encoding="UTF-8"?><Response><Message>Thanks — our team will follow up shortly.</Message></Response>`,
      { headers: { "Content-Type": "text/xml" } }
    );
  } catch (e) {
    console.error("Twilio webhook error:", e);
    return new NextResponse("<Response></Response>", {
      headers: { "Content-Type": "text/xml" },
      status: 500,
    });
  }
}
