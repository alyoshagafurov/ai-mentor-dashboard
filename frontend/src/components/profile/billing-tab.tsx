"use client";

import { Check, Sparkles, Zap, Crown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/use-api";
import { useAuth } from "@/store/auth-provider";
import { formatCurrency } from "@/lib/utils";
import type { Subscription } from "@/lib/types";

const tiers = [
  { name: "Free", price: 0, icon: Zap, perks: ["50 messages / mo", "Basic analytics"] },
  {
    name: "Pro",
    price: 19,
    icon: Sparkles,
    perks: ["Unlimited messages", "Advanced analytics", "Priority streaming"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: 64,
    icon: Crown,
    perks: ["Everything in Pro", "SSO & SAML", "Dedicated support"],
  },
];

export function BillingTab() {
  const { user } = useAuth();
  const { data: sub, loading } = useApi<Subscription | null>(
    "/v1/users/me/subscription",
  );

  return (
    <div className="space-y-6">
      {/* Current plan */}
      <Card className="relative overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm">
        <div className="absolute -right-16 -top-16 size-48 rounded-full bg-primary/15 blur-3xl" />
        <CardHeader>
          <CardTitle>Current plan</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-20 w-full" />
          ) : (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-semibold capitalize">
                    {user?.plan} plan
                  </span>
                  <Badge variant="success" className="capitalize">
                    {sub?.status ?? "active"}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {sub && sub.amount > 0
                    ? `${formatCurrency(sub.amount)}/mo · renews ${
                        sub.current_period_end
                          ? new Date(sub.current_period_end).toLocaleDateString()
                          : "soon"
                      }`
                    : "You're on the free plan. Upgrade anytime."}
                </p>
              </div>
              <Button variant="outline">Manage billing</Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Plan options */}
      <div className="grid gap-4 md:grid-cols-3">
        {tiers.map((t) => {
          const current = user?.plan === t.name.toLowerCase();
          return (
            <Card
              key={t.name}
              className={`relative bg-card/50 backdrop-blur-sm ${
                t.featured ? "border-primary/40" : ""
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl border border-border bg-background/60 text-primary">
                    <t.icon className="size-5" />
                  </span>
                  {t.featured && <Badge>Popular</Badge>}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{t.name}</h3>
                <p className="mt-1">
                  <span className="text-2xl font-semibold">${t.price}</span>
                  <span className="text-sm text-muted-foreground">/mo</span>
                </p>
                <ul className="mt-4 space-y-2">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="size-3.5 text-primary" /> {p}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={current ? "outline" : t.featured ? "gradient" : "secondary"}
                  className="mt-5 w-full"
                  disabled={current}
                >
                  {current ? "Current plan" : `Upgrade to ${t.name}`}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
