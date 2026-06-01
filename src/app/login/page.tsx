import Link from "next/link";
import { Sparkles } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { isPostgresConfigured } from "@/lib/db-config";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/demo/constants";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const dbReady = isPostgresConfigured();

  return (
    <div className="flex min-h-full flex-col bg-canvas">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-16">
        <div className="mb-8 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-gold">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-heading text-xl font-semibold text-navy">
            {APP_NAME}
          </span>
        </div>

        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-lg shadow-navy/5">
          <h1 className="font-heading text-xl font-semibold text-navy">Sign in</h1>
          <p className="mt-1 text-sm text-charcoal-light">
            Access your sales automation workspace
          </p>

          {!dbReady && (
            <div
              className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-3 text-sm text-amber-950"
              role="status"
            >
              <p className="font-medium">Database not connected yet</p>
              <p className="mt-1 text-amber-900/90">
                Demo login needs a free PostgreSQL database. Add{" "}
                <code className="rounded bg-amber-100 px-1 text-xs">
                  DATABASE_URL
                </code>{" "}
                in Vercel, then redeploy. First sign-in creates demo data
                automatically.
              </p>
              <ol className="mt-2 list-inside list-decimal space-y-1 text-xs text-amber-900/90">
                <li>
                  Create a project at{" "}
                  <a
                    href="https://neon.tech"
                    className="font-medium underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    neon.tech
                  </a>{" "}
                  (free)
                </li>
                <li>Copy the connection string (PostgreSQL)</li>
                <li>
                  Vercel → Settings → Environment Variables → paste as{" "}
                  <code className="rounded bg-amber-100 px-1">DATABASE_URL</code>
                </li>
                <li>Enable for <strong>Build</strong> and <strong>Production</strong></li>
                <li>Redeploy, then sign in with the demo credentials below</li>
              </ol>
            </div>
          )}

          <LoginForm searchParams={searchParams} dbReady={dbReady} />
          <p className="mt-6 rounded-lg bg-gold-muted/60 px-3 py-2.5 text-center text-xs text-charcoal-light">
            Demo: <span className="text-charcoal">{DEMO_EMAIL}</span> /{" "}
            <span className="text-charcoal">{DEMO_PASSWORD}</span>
          </p>
        </div>

        <Link
          href="/"
          className="mt-8 text-sm text-charcoal-light transition hover:text-navy"
        >
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
