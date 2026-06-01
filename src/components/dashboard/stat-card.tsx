import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  accent?: "navy" | "gold" | "charcoal" | "muted";
}

const accentStyles = {
  navy: "bg-navy/10 text-navy",
  gold: "bg-gold-muted text-gold",
  charcoal: "bg-charcoal/10 text-charcoal",
  muted: "bg-canvas text-charcoal-light ring-1 ring-border",
};

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  accent = "navy",
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 shadow-sm shadow-navy/5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-charcoal-light">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-navy">
            {value}
          </p>
          {hint && <p className="mt-1 text-xs text-charcoal-light">{hint}</p>}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg",
            accentStyles[accent]
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
