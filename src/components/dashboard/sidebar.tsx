"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Calendar,
  LayoutDashboard,
  Megaphone,
  MessageSquare,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";
import { APP_NAME, NAV_ITEMS } from "@/lib/constants";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { cn } from "@/lib/utils";

const iconMap = {
  LayoutDashboard,
  Users,
  MessageSquare,
  Megaphone,
  Calendar,
  Bot,
  Settings,
} as const;

export function Sidebar({
  workspaceName,
  userName,
}: {
  workspaceName?: string;
  userName?: string;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-slate-200/80 bg-slate-950 text-slate-300">
      <div className="flex items-center gap-2.5 border-b border-slate-800 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500 text-white">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-white">{APP_NAME}</p>
          <p className="text-xs text-slate-500">Sales automation</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 p-3">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon];
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-indigo-500/15 text-indigo-300"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <div className="rounded-lg bg-slate-900 p-3">
          <p className="text-xs font-medium text-slate-400">Workspace</p>
          <p className="mt-0.5 truncate text-sm text-white">
            {workspaceName ?? "Workspace"}
          </p>
          <p className="mt-1 truncate text-xs text-slate-500">{userName}</p>
          <p className="mt-2 text-xs text-emerald-400">● AI agents active</p>
          <SignOutButton />
        </div>
      </div>
    </aside>
  );
}
