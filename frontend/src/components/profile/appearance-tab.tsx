"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const options = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export function AppearanceTab() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  return (
    <div className="space-y-6">
      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <p className="text-sm text-muted-foreground">
            Choose how AI Mentor looks to you.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {options.map((o) => {
              const active = mounted && theme === o.value;
              return (
                <button
                  key={o.value}
                  onClick={() => setTheme(o.value)}
                  className={cn(
                    "relative flex flex-col items-center gap-2 rounded-xl border p-4 transition-all",
                    active
                      ? "border-primary/50 bg-primary/5"
                      : "border-border hover:border-primary/30",
                  )}
                >
                  {active && (
                    <span className="absolute right-2 top-2 grid size-4 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-2.5" />
                    </span>
                  )}
                  <o.icon className="size-5 text-primary" />
                  <span className="text-sm font-medium">{o.label}</span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {[
            { label: "Reduce motion", desc: "Minimize animations across the app" },
            { label: "Compact mode", desc: "Tighten spacing for denser layouts" },
            { label: "Email notifications", desc: "Weekly progress summaries", on: true },
          ].map((pref) => (
            <div key={pref.label} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
              <div>
                <p className="text-sm font-medium">{pref.label}</p>
                <p className="text-xs text-muted-foreground">{pref.desc}</p>
              </div>
              <Switch defaultChecked={pref.on} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
