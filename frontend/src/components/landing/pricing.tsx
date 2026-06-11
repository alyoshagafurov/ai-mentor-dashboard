"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free",
    tagline: "For getting started",
    monthly: 0,
    yearly: 0,
    features: [
      "50 messages / month",
      "Basic analytics",
      "1 chat session at a time",
      "Community support",
    ],
    cta: "Start for free",
  },
  {
    name: "Pro",
    tagline: "For serious builders",
    monthly: 24,
    yearly: 19,
    featured: true,
    features: [
      "Unlimited messages",
      "Advanced analytics & exports",
      "Unlimited chat sessions",
      "Priority streaming",
      "Custom mentor personas",
      "Priority support",
    ],
    cta: "Start free trial",
  },
  {
    name: "Enterprise",
    tagline: "For teams & orgs",
    monthly: 79,
    yearly: 64,
    features: [
      "Everything in Pro",
      "SSO & SAML",
      "Admin dashboard & roles",
      "Audit logs",
      "Dedicated success manager",
      "99.9% uptime SLA",
    ],
    cta: "Contact sales",
  },
];

export function Pricing() {
  const [yearly, setYearly] = React.useState(true);

  return (
    <section id="pricing" className="scroll-mt-24 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-balance text-lg text-muted-foreground">
            Start free. Upgrade when you&apos;re ready. Cancel anytime.
          </p>

          {/* billing toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border bg-card/40 p-1.5 backdrop-blur-sm">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                !yearly ? "bg-primary/15 text-primary" : "text-muted-foreground",
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                yearly ? "bg-primary/15 text-primary" : "text-muted-foreground",
              )}
            >
              Yearly
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-400">
                -20%
              </span>
            </button>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-7",
                  plan.featured
                    ? "border-primary/40 glass-strong glow-primary"
                    : "border-border bg-card/40",
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-[linear-gradient(110deg,oklch(0.6_0.22_285),oklch(0.6_0.2_330))] px-3 py-1 text-xs font-semibold text-white shadow-lg">
                    <Sparkles className="size-3" /> Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight">
                    ${yearly ? plan.yearly : plan.monthly}
                  </span>
                  <span className="text-sm text-muted-foreground">/mo</span>
                </div>
                {yearly && plan.monthly > 0 && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    billed annually
                  </p>
                )}

                <Button
                  asChild
                  variant={plan.featured ? "gradient" : "outline"}
                  size="lg"
                  className="mt-6 w-full"
                >
                  <Link href="/register">{plan.cta}</Link>
                </Button>

                <ul className="mt-7 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                        <Check className="size-3" />
                      </span>
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
