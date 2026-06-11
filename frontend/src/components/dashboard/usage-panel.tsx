"use client";

import { Progress } from "@/components/ui/progress";
import { formatCompact } from "@/lib/utils";
import type { UsageStat } from "@/lib/types";

export function UsagePanel({ usage }: { usage: UsageStat[] }) {
  return (
    <div className="space-y-5">
      {usage.map((u) => {
        const pct = Math.min(100, Math.round((u.used / u.limit) * 100));
        const near = pct >= 80;
        return (
          <div key={u.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium">{u.label}</span>
              <span className="text-muted-foreground tabular-nums">
                {formatCompact(u.used)} / {formatCompact(u.limit)}
              </span>
            </div>
            <Progress value={pct} />
            <p
              className={`mt-1 text-xs ${near ? "text-amber-500 dark:text-amber-400" : "text-muted-foreground"}`}
            >
              {pct}% used{near ? " · consider upgrading" : ""}
            </p>
          </div>
        );
      })}
    </div>
  );
}
