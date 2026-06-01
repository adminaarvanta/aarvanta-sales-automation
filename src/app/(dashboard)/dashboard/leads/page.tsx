import Link from "next/link";
import { DashboardHeader } from "@/components/dashboard/header";
import { AddLeadDialog } from "@/components/leads/add-lead-dialog";
import { Badge } from "@/components/ui/badge";
import {
  LEAD_SOURCE_LABELS,
  LEAD_STATUS_COLORS,
  LEAD_STATUS_LABELS,
} from "@/lib/constants";
import { getLeads } from "@/lib/data/store";
import { formatRelative } from "@/lib/utils";

export default async function LeadsPage() {
  const leads = await getLeads();

  return (
    <>
      <DashboardHeader
        title="Leads & CRM"
        description="Track, qualify, and convert leads across every channel."
        action={<AddLeadDialog />}
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Lead
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Status
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Source
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Score
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Updated
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-4">
                    <Link
                      href={`/dashboard/leads/${lead.id}`}
                      className="group"
                    >
                      <p className="font-medium text-slate-900 group-hover:text-indigo-600">
                        {lead.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        {lead.company ?? lead.email}
                      </p>
                    </Link>
                  </td>
                  <td className="px-5 py-4">
                    <Badge className={LEAD_STATUS_COLORS[lead.status]}>
                      {LEAD_STATUS_LABELS[lead.status]}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {LEAD_SOURCE_LABELS[lead.source]}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-500"
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-slate-700">
                        {lead.score}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-500">
                    {formatRelative(lead.updatedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
