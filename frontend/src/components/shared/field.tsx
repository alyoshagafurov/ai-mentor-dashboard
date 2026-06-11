"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function IconInput({
  id,
  icon,
  ...props
}: { icon: React.ReactNode } & React.ComponentProps<typeof Input>) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
        {icon}
      </span>
      <Input id={id} className="pl-10" {...props} />
    </div>
  );
}

export function Field({
  id,
  label,
  icon,
  hint,
  ...props
}: {
  label: string;
  icon: React.ReactNode;
  hint?: React.ReactNode;
} & React.ComponentProps<typeof Input>) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <Label htmlFor={id}>{label}</Label>
        {hint}
      </div>
      <IconInput id={id} icon={icon} {...props} />
    </div>
  );
}
