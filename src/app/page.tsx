import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Calendar,
  MessageSquare,
  Megaphone,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";

const features = [
  {
    icon: Bot,
    title: "AI calling agents",
    description:
      "Qualify leads, handle missed calls, and book appointments automatically.",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp automation",
    description:
      "Respond in under 60 seconds with AI that escalates hot leads to your team.",
  },
  {
    icon: Users,
    title: "CRM & lead scoring",
    description:
      "Track every lead across channels with AI qualification scores and pipeline stages.",
  },
  {
    icon: Calendar,
    title: "Appointment booking",
    description:
      "Let AI agents schedule demos and consultations without back-and-forth.",
  },
  {
    icon: Megaphone,
    title: "Campaign automation",
    description:
      "Run WhatsApp and voice campaigns with reply tracking and audience targeting.",
  },
  {
    icon: Zap,
    title: "AI follow-ups",
    description:
      "Personalised sequences at 24h, 72h, and 7 days when prospects go quiet.",
  },
];

const sectors = [
  "Education consultants",
  "Real estate",
  "Clinics",
  "Immigration firms",
  "Gyms",
  "Local businesses",
];

export default function HomePage() {
  return (
    <div className="min-h-full bg-canvas text-charcoal">
      <header className="border-b border-border bg-surface/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-gold">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-heading font-semibold text-navy">{APP_NAME}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-charcoal-light transition hover:text-navy"
            >
              Sign in
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-medium text-white transition hover:bg-navy-deep"
            >
              Open dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 text-center md:pt-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-muted px-4 py-1.5 text-sm text-[#8a7048]">
            <Target className="h-4 w-4" />
            Built for UK SMEs & consultancies
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-navy md:text-5xl md:leading-tight">
            {APP_TAGLINE}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-charcoal-light">
            Stop losing leads to slow replies and manual follow-up. Unify
            WhatsApp, phone, and email in one AI-powered workspace.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/login"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-navy px-8 text-base font-medium text-white transition hover:bg-navy-deep"
            >
              Start free demo
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/dashboard/leads"
              className="inline-flex h-12 items-center rounded-xl border border-border bg-surface px-8 text-base font-medium text-charcoal transition hover:border-gold/40 hover:text-navy"
            >
              View sample CRM
            </Link>
          </div>
        </section>

        <section className="border-y border-border bg-gradient-to-b from-surface to-canvas py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-sm font-semibold uppercase tracking-wide text-charcoal-light">
              Strong fit for
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {sectors.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-charcoal"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center font-heading text-2xl font-semibold text-navy">
            Everything in one platform
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-charcoal-light">
            From first touch to booked appointment — automate acquisition and
            communication without juggling tools.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-border bg-surface p-6 shadow-sm shadow-navy/5 transition hover:border-gold/30"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-muted text-gold">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading font-semibold text-navy">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-light">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-gradient-to-b from-navy/5 to-canvas py-16">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <h2 className="font-heading text-2xl font-semibold text-navy">
              Ready to see your pipeline?
            </h2>
            <p className="mt-3 text-charcoal-light">
              The demo workspace includes sample leads, conversations, campaigns,
              and AI agents — no setup required.
            </p>
            <Link
              href="/login"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-navy px-8 py-3 font-medium text-white hover:bg-navy-deep"
            >
              Go to dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8 text-center text-sm text-charcoal-light">
        © {new Date().getFullYear()} {APP_NAME}. Demo application.
      </footer>
    </div>
  );
}
