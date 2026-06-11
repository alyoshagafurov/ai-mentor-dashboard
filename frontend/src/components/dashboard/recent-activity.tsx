"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Plus,
  LogIn,
  GraduationCap,
  Activity,
  type LucideIcon,
} from "lucide-react";
import { timeAgo } from "@/lib/utils";
import type { DashboardOverview } from "@/lib/types";

const iconMap: Record<string, LucideIcon> = {
  message_sent: MessageSquare,
  session_created: Plus,
  login: LogIn,
  skill: GraduationCap,
};

type Item = DashboardOverview["recent_activity"][number];

export function RecentActivity({ items }: { items: Item[] }) {
  if (!items.length) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No activity yet — start a conversation to see it here.
      </p>
    );
  }

  return (
    <ul className="space-y-1">
      {items.map((item, i) => {
        const Icon = iconMap[item.type] ?? Activity;
        return (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-accent/50"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-background/60 text-primary">
              <Icon className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {item.description}
              </p>
            </div>
            <span className="shrink-0 text-xs text-muted-foreground">
              {timeAgo(item.created_at)}
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}
