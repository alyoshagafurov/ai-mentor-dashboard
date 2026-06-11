"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useCountUp } from "@/hooks/use-count-up";
import { cn, formatCompact } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: number;
  delta: number;
  icon: LucideIcon;
  suffix?: string;
  prefix?: string;
  format?: "compact" | "plain";
  index?: number;
}

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  suffix = "",
  prefix = "",
  format = "compact",
  index = 0,
}: StatCardProps) {
  const animated = useCountUp(value);
  const positive = delta >= 0;
  const display =
    format === "compact" ? formatCompact(Math.round(animated)) : Math.round(animated).toString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="card-hover group relative overflow-hidden bg-card/50 p-5 backdrop-blur-sm">
        <div className="absolute -right-8 -top-8 size-28 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative flex items-start justify-between">
          <span className="grid size-11 place-items-center rounded-xl border border-border bg-background/60 text-primary">
            <Icon className="size-5" />
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium",
              positive
                ? "bg-emerald-500/15 text-emerald-500 dark:text-emerald-400"
                : "bg-rose-500/15 text-rose-500 dark:text-rose-400",
            )}
          >
            {positive ? (
              <ArrowUpRight className="size-3" />
            ) : (
              <ArrowDownRight className="size-3" />
            )}
            {Math.abs(delta)}%
          </span>
        </div>
        <p className="relative mt-4 text-3xl font-semibold tracking-tight tabular-nums">
          {prefix}
          {display}
          {suffix}
        </p>
        <p className="relative mt-1 text-sm text-muted-foreground">{label}</p>
      </Card>
    </motion.div>
  );
}
