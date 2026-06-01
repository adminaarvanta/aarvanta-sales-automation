import Link from "next/link";
import { DashboardHeader } from "@/components/dashboard/header";
import { DemoInboundForm } from "@/components/settings/demo-inbound-form";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { APP_NAME } from "@/lib/constants";
import { getIntegrationStatus } from "@/lib/data/store";
import { getSessionWorkspace } from "@/lib/auth/session";
import { auth } from "@/auth";
import {
  Building2,
  CheckCircle2,
  Circle,
  ExternalLink,
  MessageSquare,
  Phone,
  Sparkles,
} from "lucide-react";

export default async function SettingsPage() {
  const [session, workspace, integrations] = await Promise.all([
    auth(),
    getSessionWorkspace(),
    getIntegrationStatus(),
  ]);

  const items = [
    {
      name: "WhatsApp Business API",
      description: "Webhook: POST /api/webhooks/whatsapp",
      icon: MessageSquare,
      connected: integrations.whatsapp,
      env: "WHATSAPP_ACCESS_TOKEN",
    },
    {
      name: "Twilio Voice",
      description: "Webhook: POST /api/webhooks/twilio",
      icon: Phone,
      connected: integrations.twilio,
      env: "TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN",
    },
    {
      name: "OpenAI",
      description: "AI replies, lead scoring, auto-responses",
      icon: Sparkles,
      connected: integrations.openai,
      env: "OPENAI_API_KEY",
    },
  ];

  return (
    <>
      <DashboardHeader
        title="Settings"
        description="Workspace, integrations, and demo tools."
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <Card>
            <CardHeader>
              <h2 className="flex items-center gap-2 font-semibold text-slate-900">
                <Building2 className="h-4 w-4 text-slate-400" />
                Workspace
              </h2>
            </CardHeader>
            <CardBody className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500">Product</span>
                <span className="font-medium text-slate-900">{APP_NAME}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500">Organisation</span>
                <span className="font-medium text-slate-900">
                  {workspace?.name ?? "—"}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500">Signed in as</span>
                <span className="font-medium text-slate-900">
                  {session?.user?.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Timezone</span>
                <span className="font-medium text-slate-900">
                  {workspace?.timezone ?? "Europe/London"}
                </span>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-900">Integrations</h2>
              <p className="mt-1 text-sm text-slate-500">
                Add keys to <code className="text-xs">.env</code> and restart.
                Without keys, the app uses demo AI and local webhooks.
              </p>
            </CardHeader>
            <CardBody className="space-y-4 p-0">
              {items.map((item, i) => (
                <div
                  key={item.name}
                  className={`flex items-start gap-4 px-5 py-4 ${
                    i < items.length - 1 ? "border-b border-slate-100" : ""
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.description}</p>
                    <p className="mt-1 font-mono text-xs text-slate-400">
                      {item.env}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 text-sm font-medium ${
                      item.connected ? "text-emerald-600" : "text-amber-600"
                    }`}
                  >
                    {item.connected ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> Connected
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4" /> Demo mode
                      </>
                    )}
                  </span>
                </div>
              ))}
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-900">
                Simulate inbound message
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Test lead capture and WhatsApp AI auto-reply without external
                APIs.
              </p>
            </CardHeader>
            <CardBody>
              <DemoInboundForm />
            </CardBody>
          </Card>

          <Card>
            <CardBody className="text-sm text-slate-600">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-medium text-indigo-600 hover:text-indigo-500"
              >
                Back to marketing site
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </CardBody>
          </Card>
        </div>
      </div>
    </>
  );
}

export const metadata = { title: "Settings" };
