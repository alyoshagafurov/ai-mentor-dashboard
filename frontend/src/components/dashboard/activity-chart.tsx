"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ActivityPoint } from "@/lib/types";

interface Props {
  data: ActivityPoint[];
}

export function ActivityChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="fillMessages" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.68 0.2 285)" stopOpacity={0.45} />
            <stop offset="100%" stopColor="oklch(0.68 0.2 285)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="fillTokens" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.16 200)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="oklch(0.72 0.16 200)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="var(--border)"
          opacity={0.5}
        />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          minTickGap={24}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          width={48}
        />
        <Tooltip
          cursor={{ stroke: "var(--primary)", strokeOpacity: 0.3 }}
          content={<ChartTooltip />}
        />
        <Area
          type="monotone"
          dataKey="messages"
          stroke="oklch(0.68 0.2 285)"
          strokeWidth={2.5}
          fill="url(#fillMessages)"
          name="Messages"
        />
        <Area
          type="monotone"
          dataKey="tokens"
          stroke="oklch(0.72 0.16 200)"
          strokeWidth={2}
          fill="url(#fillTokens)"
          name="Tokens"
          yAxisId={0}
          hide
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="mb-1 font-medium text-foreground">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-2 text-muted-foreground">
          <span
            className="size-2 rounded-full"
            style={{ background: p.color }}
          />
          {p.name}:{" "}
          <span className="font-medium text-foreground">
            {p.value.toLocaleString()}
          </span>
        </p>
      ))}
    </div>
  );
}
