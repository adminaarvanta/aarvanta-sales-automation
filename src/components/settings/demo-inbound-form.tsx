"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";

export function DemoInboundForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setStatus(null);

    const formData = new FormData(e.currentTarget);
    const res = await fetch("/api/demo/inbound", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: formData.get("content"),
        channel: formData.get("channel"),
        leadPhone: formData.get("leadPhone") || undefined,
        leadName: formData.get("leadName") || undefined,
      }),
    });

    setPending(false);
    if (res.ok) {
      setStatus("Message ingested. Check Conversations — AI may have auto-replied.");
      (e.target as HTMLFormElement).reset();
    } else {
      setStatus("Failed to simulate inbound message.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="leadName">Sender name</Label>
          <Input id="leadName" name="leadName" placeholder="Test Prospect" />
        </div>
        <div>
          <Label htmlFor="leadPhone">Phone</Label>
          <Input id="leadPhone" name="leadPhone" placeholder="+44 7700 900111" />
        </div>
      </div>
      <div>
        <Label htmlFor="channel">Channel</Label>
        <Select id="channel" name="channel" defaultValue="whatsapp">
          <option value="whatsapp">WhatsApp</option>
          <option value="phone">Phone</option>
          <option value="email">Email</option>
        </Select>
      </div>
      <div>
        <Label htmlFor="content">Message *</Label>
        <Textarea
          id="content"
          name="content"
          required
          placeholder="Hi, I'd like to know your pricing…"
        />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Simulate inbound message"}
      </Button>
      {status && <p className="text-sm text-emerald-700">{status}</p>}
    </form>
  );
}
