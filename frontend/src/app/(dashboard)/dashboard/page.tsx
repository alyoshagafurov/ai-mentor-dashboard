"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Layers,
  Cpu,
  Flame,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StatCard } from "@/components/dashboard/stat-card";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { SkillChart } from "@/components/dashboard/skill-chart";
import { UsagePanel } from "@/components/dashboard/usage-panel";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { useApi } from "@/hooks/use-api";
import { useAuth } from "@/store/auth-provider";
import type { DashboardOverview } from "@/lib/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, loading } = useApi<DashboardOverview>("/v1/analytics/overview");

  const firstName = user?.full_name.split(" ")[0] ?? "there";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            {greeting}, {firstName} 👋
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Here&apos;s what&apos;s happening with your growth today.
          </p>
        </div>
        <Button asChild variant="gradient">
          <Link href="/chat">
            <Sparkles className="size-4" /> New mentor session
          </Link>
        </Button>
      </motion.div>

      {/* Stat cards */}
      {loading || !data ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[152px] rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            index={0}
            label="Total messages"
            value={data.stats.total_messages}
            delta={data.stats.messages_delta}
            icon={MessageSquare}
          />
          <StatCard
            index={1}
            label="Active sessions"
            value={data.stats.active_sessions}
            delta={data.stats.sessions_delta}
            icon={Layers}
            format="plain"
          />
          <StatCard
            index={2}
            label="Tokens used"
            value={data.stats.tokens_used}
            delta={data.stats.tokens_delta}
            icon={Cpu}
          />
          <StatCard
            index={3}
            label="Day streak"
            value={data.stats.streak_days}
            delta={data.stats.streak_delta}
            icon={Flame}
            format="plain"
            suffix="d"
          />
        </div>
      )}

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="bg-card/50 backdrop-blur-sm lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Activity overview</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Messages exchanged over the last 14 days
              </p>
            </div>
            <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
              <span className="size-2 rounded-full bg-primary" /> Messages
            </span>
          </CardHeader>
          <CardContent>
            {loading || !data ? (
              <Skeleton className="h-[280px] w-full" />
            ) : (
              <ActivityChart data={data.activity} />
            )}
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Focus areas</CardTitle>
            <p className="text-sm text-muted-foreground">
              Where you&apos;ve been spending time
            </p>
          </CardHeader>
          <CardContent>
            {loading || !data ? (
              <Skeleton className="h-44 w-full" />
            ) : (
              <SkillChart data={data.skill_distribution} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Activity + usage */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="bg-card/50 backdrop-blur-sm lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Recent activity</CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-muted-foreground">
              <Link href="/chat">
                View all <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {loading || !data ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (
              <RecentActivity items={data.recent_activity} />
            )}
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Usage this month</CardTitle>
            <p className="text-sm text-muted-foreground">Your plan limits</p>
          </CardHeader>
          <CardContent>
            {loading || !data ? (
              <div className="space-y-5">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (
              <UsagePanel usage={data.usage} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
