import Link from "next/link";
import { Sparkles } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  return (
    <div className="flex min-h-full flex-col bg-slate-950">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-16">
        <div className="mb-8 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-xl font-semibold text-white">{APP_NAME}</span>
        </div>

        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl">
          <h1 className="text-xl font-semibold text-white">Sign in</h1>
          <p className="mt-1 text-sm text-slate-400">
            Access your sales automation workspace
          </p>
          <LoginForm searchParams={searchParams} />
          <p className="mt-6 rounded-lg bg-slate-800/80 px-3 py-2.5 text-center text-xs text-slate-400">
            Demo: <span className="text-slate-200">demo@flowreach.app</span> /{" "}
            <span className="text-slate-200">demo1234</span>
          </p>
        </div>

        <Link
          href="/"
          className="mt-8 text-sm text-slate-500 hover:text-slate-300"
        >
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
