import Link from "next/link";
import {
  Calendar,
  Clock,
  MessageSquare,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LEAD_STATUS_COLORS,
  LEAD_STATUS_LABELS,
} from "@/lib/constants";
import {
  getDashboardStats,
  getLeads,
  getConversations,
  getAppointments,
} from "@/lib/data/store";
import { formatRelative } from "@/lib/utils";

export default async function DashboardPage() {
  const [stats, leads, conversations, appointments] = await Promise.all([
    getDashboardStats(),
    getLeads(),
    getConversations(),
    getAppointments(),
  ]);

  const recentLeads = leads.slice(0, 5);
  const upcomingAppointments = appointments
    .filter((a) => a.status === "scheduled")
    .slice(0, 4);

  return (
    <>
      <DashboardHeader
        title="Overview"
        description="Pipeline health, conversations, and AI automation at a glance."
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total leads"
            value={stats.totalLeads}
            hint={`+${stats.newLeadsToday} today`}
            icon={Users}
            accent="indigo"
          />
          <StatCard
            label="Qualified pipeline"
            value={stats.qualifiedLeads}
            hint="Qualified + proposal"
            icon={Target}
            accent="violet"
          />
          <StatCard
            label="Active conversations"
            value={stats.activeConversations}
            hint="Unread threads"
            icon={MessageSquare}
            accent="amber"
          />
          <StatCard
            label="Campaign reply rate"
            value={`${stats.campaignReplyRate}%`}
            hint="Active campaigns"
            icon={TrendingUp}
            accent="emerald"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 ring-1 ring-slate-200">
            <Clock className="h-4 w-4 text-indigo-500" />
            Avg AI response: <strong>{stats.avgResponseMinutes} min</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 ring-1 ring-slate-200">
            <Calendar className="h-4 w-4 text-emerald-500" />
            Appointments this week: <strong>{stats.appointmentsThisWeek}</strong>
          </span>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-slate-900">Recent leads</h2>
                <Link
                  href="/dashboard/leads"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  View all
                </Link>
              </div>
            </CardHeader>
            <CardBody className="p-0">
              <ul className="divide-y divide-slate-100">
                {recentLeads.map((lead) => (
                  <li key={lead.id}>
                    <Link
                      href={`/dashboard/leads/${lead.id}`}
                      className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50"
                    >
                      <div>
                        <p className="font-medium text-slate-900">{lead.name}</p>
                        <p className="text-sm text-slate-500">
                          {lead.company ?? lead.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-slate-600">
                          {lead.score}
                        </span>
                        <Badge className={LEAD_STATUS_COLORS[lead.status]}>
                          {LEAD_STATUS_LABELS[lead.status]}
                        </Badge>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-slate-900">Upcoming appointments</h2>
                <Link
                  href="/dashboard/appointments"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  Calendar
                </Link>
              </div>
            </CardHeader>
            <CardBody className="p-0">
              {upcomingAppointments.length === 0 ? (
                <p className="px-5 py-8 text-sm text-slate-500">No upcoming appointments.</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {upcomingAppointments.map((apt) => {
                    const lead = leads.find((l) => l.id === apt.leadId);
                    return (
                      <li key={apt.id} className="px-5 py-3.5">
                        <p className="font-medium text-slate-900">{apt.title}</p>
                        <p className="text-sm text-slate-500">
                          {lead?.name} · {formatRelative(apt.scheduledAt)}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardBody>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <h2 className="font-semibold text-slate-900">Recent conversations</h2>
          </CardHeader>
          <CardBody className="p-0">
            <ul className="divide-y divide-slate-100">
              {conversations.slice(0, 3).map((conv) => {
                const lead = leads.find((l) => l.id === conv.leadId);
                const lastMsg = conv.messages[conv.messages.length - 1];
                return (
                  <li key={conv.id}>
                    <Link
                      href="/dashboard/conversations"
                      className="block px-5 py-3.5 hover:bg-slate-50"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-slate-900">{lead?.name}</p>
                        {conv.unreadCount > 0 && (
                          <Badge className="bg-indigo-500/15 text-indigo-700 ring-indigo-500/30">
                            {conv.unreadCount} new
                          </Badge>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-sm text-slate-500">
                        {lastMsg?.content}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </CardBody>
        </Card>
      </div>
    </>
  );
}
