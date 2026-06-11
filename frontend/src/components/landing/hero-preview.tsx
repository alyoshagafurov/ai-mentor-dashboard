"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  MessageSquare,
  BarChart3,
  Settings,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const bars = [42, 58, 36, 72, 54, 88, 64, 96, 78, 110, 92, 124];
const nav = [
  { icon: LayoutDashboard, active: true },
  { icon: MessageSquare, active: false },
  { icon: BarChart3, active: false },
  { icon: Settings, active: false },
];

export function HeroPreview() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border glass-strong p-2 shadow-2xl shadow-black/20">
      {/* window chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2">
        <span className="size-3 rounded-full bg-red-400/80" />
        <span className="size-3 rounded-full bg-amber-400/80" />
        <span className="size-3 rounded-full bg-emerald-400/80" />
        <div className="ml-3 hidden h-6 flex-1 items-center rounded-md bg-background/40 px-3 text-xs text-muted-foreground sm:flex">
          app.ai-mentor.com/dashboard
        </div>
      </div>

      <div className="flex gap-3 rounded-xl bg-background/30 p-3">
        {/* mini sidebar */}
        <div className="hidden flex-col items-center gap-3 rounded-xl bg-card/50 p-3 sm:flex">
          <div className="size-8 rounded-lg bg-[linear-gradient(135deg,oklch(0.62_0.22_285),oklch(0.6_0.2_330))]" />
          <div className="mt-2 flex flex-col gap-2">
            {nav.map(({ icon: Icon, active }, i) => (
              <div
                key={i}
                className={`grid size-9 place-items-center rounded-lg ${active ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}
              >
                <Icon className="size-4" />
              </div>
            ))}
          </div>
        </div>

        {/* main */}
        <div className="flex-1 space-y-3">
          {/* stat cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Messages", value: "12.4K", delta: "+18%" },
              { label: "Sessions", value: "342", delta: "+12%" },
              { label: "Streak", value: "27d", delta: "+3" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="rounded-xl border border-border bg-card/60 p-3"
              >
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  {s.label}
                </p>
                <p className="mt-1 text-lg font-semibold sm:text-xl">{s.value}</p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400">
                  <TrendingUp className="size-3" /> {s.delta}
                </p>
              </motion.div>
            ))}
          </div>

          {/* chart */}
          <div className="rounded-xl border border-border bg-card/60 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Weekly activity</p>
                <p className="text-xs text-muted-foreground">Messages over time</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                <Sparkles className="size-3" /> Live
              </span>
            </div>
            <div className="flex h-28 items-end gap-1.5">
              {bars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${(h / 124) * 100}%` }}
                  transition={{ delay: 0.7 + i * 0.04, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 rounded-t bg-[linear-gradient(180deg,oklch(0.7_0.2_285),oklch(0.55_0.2_300/0.4))]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
