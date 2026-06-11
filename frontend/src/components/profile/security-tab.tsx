"use client";

import * as React from "react";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/shared/field";
import { apiFetch, ApiError } from "@/lib/api";

export function SecurityTab() {
  const [current, setCurrent] = React.useState("");
  const [next, setNext] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (next.length < 8) return toast.error("New password must be 8+ characters");
    if (next !== confirm) return toast.error("Passwords do not match");
    setSaving(true);
    try {
      await apiFetch("/v1/users/me/password", {
        method: "PUT",
        body: JSON.stringify({ current_password: current, new_password: next }),
      });
      toast.success("Password updated");
      setCurrent("");
      setNext("");
      setConfirm("");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="size-5 text-primary" /> Password & security
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="max-w-md space-y-4">
          <Field
            id="current"
            label="Current password"
            type="password"
            icon={<Lock className="size-4" />}
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            placeholder="••••••••"
            required
          />
          <Field
            id="next"
            label="New password"
            type="password"
            icon={<Lock className="size-4" />}
            value={next}
            onChange={(e) => setNext(e.target.value)}
            placeholder="At least 8 characters"
            required
          />
          <Field
            id="confirm"
            label="Confirm new password"
            type="password"
            icon={<Lock className="size-4" />}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Repeat new password"
            required
          />
          <Button type="submit" variant="gradient" disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : "Update password"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
