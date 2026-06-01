import Link from "next/link";
import { format, parseISO, isFuture } from "date-fns";
import { AddAppointmentDialog } from "@/components/appointments/add-appointment-dialog";
import { DashboardHeader } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody } from "@/components/ui/card";
import {
  APPOINTMENT_STATUS_COLORS,
  APPOINTMENT_STATUS_LABELS,
} from "@/lib/constants";
import { getAppointments, getLeads } from "@/lib/data/store";
import { Calendar, Clock } from "lucide-react";

export default async function AppointmentsPage() {
  const [appointments, leads] = await Promise.all([
    getAppointments(),
    getLeads(),
  ]);

  const upcoming = appointments.filter(
    (a) => a.status === "scheduled" && isFuture(parseISO(a.scheduledAt))
  );
  const past = appointments.filter(
    (a) =>
      a.status !== "scheduled" ||
      !isFuture(parseISO(a.scheduledAt))
  );

  return (
    <>
      <DashboardHeader
        title="Appointments"
        description="Demos, consultations, and onboarding booked by you or AI agents."
        action={<AddAppointmentDialog leads={leads} />}
      />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <Card>
            <CardBody className="flex items-center gap-4 py-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Upcoming</p>
                <p className="text-2xl font-semibold text-slate-900">
                  {upcoming.length}
                </p>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="flex items-center gap-4 py-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Completed this month</p>
                <p className="text-2xl font-semibold text-slate-900">
                  {
                    appointments.filter((a) => a.status === "completed")
                      .length
                  }
                </p>
              </div>
            </CardBody>
          </Card>
        </div>

        <section className="mb-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Upcoming
          </h2>
          {upcoming.length === 0 ? (
            <p className="text-sm text-slate-500">No upcoming appointments.</p>
          ) : (
            <div className="space-y-3">
              {upcoming.map((apt) => {
                const lead = leads.find((l) => l.id === apt.leadId);
                const when = parseISO(apt.scheduledAt);
                return (
                  <Card key={apt.id}>
                    <CardBody className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {apt.title}
                        </p>
                        <p className="text-sm text-slate-500">
                          {lead ? (
                            <Link
                              href={`/dashboard/leads/${lead.id}`}
                              className="text-indigo-600 hover:text-indigo-500"
                            >
                              {lead.name}
                            </Link>
                          ) : (
                            "Unknown lead"
                          )}
                          {" · "}
                          {apt.durationMinutes} min
                        </p>
                        {apt.notes && (
                          <p className="mt-1 text-sm text-slate-600">
                            {apt.notes}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-slate-900">
                          {format(when, "EEE, MMM d")}
                        </p>
                        <p className="text-sm text-slate-500">
                          {format(when, "h:mm a")}
                        </p>
                        <Badge
                          className={`mt-2 ${APPOINTMENT_STATUS_COLORS[apt.status]}`}
                        >
                          {APPOINTMENT_STATUS_LABELS[apt.status]}
                        </Badge>
                      </div>
                    </CardBody>
                  </Card>
                );
              })}
            </div>
          )}
        </section>

        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
            History
          </h2>
          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Appointment
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Lead
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Date
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {past.map((apt) => {
                  const lead = leads.find((l) => l.id === apt.leadId);
                  const when = parseISO(apt.scheduledAt);
                  return (
                    <tr key={apt.id} className="hover:bg-slate-50/50">
                      <td className="px-5 py-4 font-medium text-slate-900">
                        {apt.title}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {lead?.name ?? "—"}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {format(when, "MMM d, yyyy · h:mm a")}
                      </td>
                      <td className="px-5 py-4">
                        <Badge
                          className={APPOINTMENT_STATUS_COLORS[apt.status]}
                        >
                          {APPOINTMENT_STATUS_LABELS[apt.status]}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}

export const metadata = { title: "Appointments" };
