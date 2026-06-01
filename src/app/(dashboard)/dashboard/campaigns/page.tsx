import { CampaignActions } from "@/components/campaigns/campaign-actions";
import { DashboardHeader } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody } from "@/components/ui/card";
import {
  CAMPAIGN_STATUS_COLORS,
  CAMPAIGN_STATUS_LABELS,
} from "@/lib/constants";
import { getCampaigns } from "@/lib/data/store";
import { formatRelative } from "@/lib/utils";
import { Megaphone, Reply, Send } from "lucide-react";

function replyRate(sent: number, replied: number) {
  if (sent === 0) return 0;
  return Math.round((replied / sent) * 100);
}

export default async function CampaignsPage() {
  const campaigns = await getCampaigns();

  const active = campaigns.filter((c) => c.status === "active");
  const totalSent = campaigns.reduce((s, c) => s + c.sent, 0);
  const totalReplied = campaigns.reduce((s, c) => s + c.replied, 0);

  return (
    <>
      <DashboardHeader
        title="Campaigns"
        description="WhatsApp and voice outreach with reply tracking and audience targeting."
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardBody className="flex items-center gap-4 py-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600">
                <Megaphone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Active campaigns</p>
                <p className="text-2xl font-semibold text-slate-900">
                  {active.length}
                </p>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="flex items-center gap-4 py-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/15 text-violet-600">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Messages sent</p>
                <p className="text-2xl font-semibold text-slate-900">
                  {totalSent.toLocaleString()}
                </p>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="flex items-center gap-4 py-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600">
                <Reply className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Overall reply rate</p>
                <p className="text-2xl font-semibold text-slate-900">
                  {replyRate(totalSent, totalReplied)}%
                </p>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="space-y-4">
          {campaigns.map((campaign) => {
            const rate = replyRate(campaign.sent, campaign.replied);
            const openRate =
              campaign.sent > 0
                ? Math.round((campaign.opened / campaign.sent) * 100)
                : 0;

            return (
              <Card key={campaign.id}>
                <CardBody className="py-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-slate-900">
                          {campaign.name}
                        </h3>
                        <Badge
                          className={
                            CAMPAIGN_STATUS_COLORS[campaign.status]
                          }
                        >
                          {CAMPAIGN_STATUS_LABELS[campaign.status]}
                        </Badge>
                        <Badge className="capitalize bg-slate-100 text-slate-600 ring-slate-200">
                          {campaign.channel}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">
                        {campaign.audience}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        Created {formatRelative(campaign.createdAt)}
                        {campaign.scheduledAt &&
                          campaign.status === "draft" &&
                          ` · Scheduled ${formatRelative(campaign.scheduledAt)}`}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                    <CampaignActions
                      campaignId={campaign.id}
                      status={campaign.status}
                    />
                    <div className="flex shrink-0 gap-6 text-center sm:gap-8">
                      <div>
                        <p className="text-lg font-semibold text-slate-900">
                          {campaign.sent}
                        </p>
                        <p className="text-xs text-slate-500">Sent</p>
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-slate-900">
                          {openRate}%
                        </p>
                        <p className="text-xs text-slate-500">Opened</p>
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-indigo-600">
                          {rate}%
                        </p>
                        <p className="text-xs text-slate-500">Replied</p>
                      </div>
                    </div>
                    </div>
                  </div>
                  {campaign.sent > 0 && (
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-500 transition-all"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  )}
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
}

export const metadata = { title: "Campaigns" };
