"use client";

import { motion } from "framer-motion";
import { Users, DollarSign, Activity, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { StatCard } from "@/components/dashboard/stat-card";
import { SkillChart } from "@/components/dashboard/skill-chart";
import { SignupsChart } from "@/components/admin/signups-chart";
import { UsersTable } from "@/components/admin/users-table";
import { useApi } from "@/hooks/use-api";
import type { AdminOverview } from "@/lib/types";

export default function AdminPage() {
  const { data, loading } = useApi<AdminOverview>("/v1/admin/overview");

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
            Admin console
            <Badge variant="default">Live</Badge>
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Platform health, growth, and user management.
          </p>
        </div>
      </motion.div>

      {/* KPIs */}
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
            label="Total users"
            value={data.totals.users}
            delta={data.totals.users_delta}
            icon={Users}
            format="plain"
          />
          <StatCard
            index={1}
            label="Monthly revenue"
            value={data.totals.mrr}
            delta={data.totals.mrr_delta}
            icon={DollarSign}
            format="plain"
            prefix="$"
          />
          <StatCard
            index={2}
            label="Active today"
            value={data.totals.active_today}
            delta={data.totals.active_delta}
            icon={Activity}
            format="plain"
          />
          <StatCard
            index={3}
            label="Total messages"
            value={data.totals.messages_total}
            delta={data.totals.messages_delta}
            icon={MessageSquare}
          />
        </div>
      )}

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="bg-card/50 backdrop-blur-sm lg:col-span-2">
          <CardHeader>
            <CardTitle>New sign-ups</CardTitle>
            <p className="text-sm text-muted-foreground">Last 14 days</p>
          </CardHeader>
          <CardContent>
            {loading || !data ? (
              <Skeleton className="h-[280px] w-full" />
            ) : (
              <SignupsChart data={data.signups} />
            )}
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Plan distribution</CardTitle>
            <p className="text-sm text-muted-foreground">Across all accounts</p>
          </CardHeader>
          <CardContent>
            {loading || !data ? (
              <Skeleton className="h-44 w-full" />
            ) : (
              <SkillChart data={data.plan_breakdown} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Users table */}
      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Recent users</CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage accounts and access
          </p>
        </CardHeader>
        <CardContent className="px-0">
          {loading || !data ? (
            <div className="space-y-2 px-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          ) : (
            <UsersTable initial={data.recent_users} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
