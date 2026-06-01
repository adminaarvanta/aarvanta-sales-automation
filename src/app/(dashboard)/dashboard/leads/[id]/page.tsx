import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/header";
import { RescoreButton } from "@/components/leads/rescore-button";
import { LeadStatusSelect } from "@/components/leads/lead-status-select";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import {
  LEAD_SOURCE_LABELS,
  LEAD_STATUS_COLORS,
  LEAD_STATUS_LABELS,
} from "@/lib/constants";
import { getLeadById, getConversations } from "@/lib/data/store";
import { formatRelative } from "@/lib/utils";

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [lead, conversations] = await Promise.all([
    getLeadById(id),
    getConversations(),
  ]);

  if (!lead) notFound();

  const leadConversations = conversations.filter((c) => c.leadId === lead.id);

  return (
    <>
      <DashboardHeader
        title={lead.name}
        description={lead.company ?? "Lead profile"}
        action={
          <Link
            href="/dashboard/leads"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to leads
          </Link>
        }
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-slate-900">Lead qualification</h2>
              </CardHeader>
              <CardBody className="space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase text-slate-400">
                      AI score
                    </p>
                    <p className="text-3xl font-semibold text-indigo-600">
                      {lead.score}
                      <span className="text-lg text-slate-400">/100</span>
                    </p>
                  </div>
                  <div>
                    <p className="mb-1.5 text-xs font-medium uppercase text-slate-400">
                      Pipeline status
                    </p>
                    <LeadStatusSelect leadId={lead.id} currentStatus={lead.status} />
                  </div>
                  <RescoreButton leadId={lead.id} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase text-slate-400">
                    Notes
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {lead.notes || "No notes yet."}
                  </p>
                </div>
                {lead.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {lead.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className="bg-slate-100 text-slate-600 ring-slate-200"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="font-semibold text-slate-900">Conversations</h2>
              </CardHeader>
              <CardBody>
                {leadConversations.length === 0 ? (
                  <p className="text-sm text-slate-500">No conversations yet.</p>
                ) : (
                  <ul className="space-y-3">
                    {leadConversations.map((conv) => {
                      const last = conv.messages[conv.messages.length - 1];
                      return (
                        <li
                          key={conv.id}
                          className="rounded-lg border border-slate-100 p-3"
                        >
                          <div className="flex items-center justify-between">
                            <Badge className="capitalize bg-slate-100 text-slate-600 ring-slate-200">
                              {conv.channel}
                            </Badge>
                            <span className="text-xs text-slate-400">
                              {formatRelative(conv.lastMessageAt)}
                            </span>
                          </div>
                          <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                            {last?.content}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </CardBody>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-slate-900">Contact</h2>
              </CardHeader>
              <CardBody className="space-y-3 text-sm">
                <a
                  href={`mailto:${lead.email}`}
                  className="flex items-center gap-2 text-slate-700 hover:text-indigo-600"
                >
                  <Mail className="h-4 w-4 text-slate-400" />
                  {lead.email}
                </a>
                <a
                  href={`tel:${lead.phone}`}
                  className="flex items-center gap-2 text-slate-700 hover:text-indigo-600"
                >
                  <Phone className="h-4 w-4 text-slate-400" />
                  {lead.phone}
                </a>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Status</span>
                  <Badge className={LEAD_STATUS_COLORS[lead.status]}>
                    {LEAD_STATUS_LABELS[lead.status]}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Source</span>
                  <span className="font-medium text-slate-900">
                    {LEAD_SOURCE_LABELS[lead.source]}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Created</span>
                  <span className="text-slate-900">
                    {formatRelative(lead.createdAt)}
                  </span>
                </div>
                {lead.lastContactAt && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Last contact</span>
                    <span className="text-slate-900">
                      {formatRelative(lead.lastContactAt)}
                    </span>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
