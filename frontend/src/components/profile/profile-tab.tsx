"use client";

import * as React from "react";
import { Loader2, Mail, User as UserIcon, Check } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/shared/field";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { apiFetch, ApiError } from "@/lib/api";
import { useAuth } from "@/store/auth-provider";
import { initials } from "@/lib/utils";
import type { User } from "@/lib/types";

export function ProfileTab() {
  const { user, refresh } = useAuth();
  const [fullName, setFullName] = React.useState(user?.full_name ?? "");
  const [saving, setSaving] = React.useState(false);

  if (!user) return null;
  const dirty = fullName.trim() !== user.full_name && fullName.trim().length > 0;

  async function save() {
    setSaving(true);
    try {
      await apiFetch<User>("/v1/users/me", {
        method: "PATCH",
        body: JSON.stringify({ full_name: fullName.trim() }),
      });
      await refresh();
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Personal information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <Avatar className="size-16 border border-border">
            {user.avatar_url && <AvatarImage src={user.avatar_url} />}
            <AvatarFallback className="text-lg">
              {initials(user.full_name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <Button variant="outline" size="sm">
              Change avatar
            </Button>
            <p className="mt-1.5 text-xs text-muted-foreground">
              JPG, PNG or GIF. Max 2MB.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="full_name"
            label="Full name"
            icon={<UserIcon className="size-4" />}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Field
            id="email"
            label="Email"
            icon={<Mail className="size-4" />}
            value={user.email}
            disabled
            hint={<span className="text-xs text-muted-foreground">Verified</span>}
          />
        </div>

        <div className="flex justify-end">
          <Button onClick={save} disabled={!dirty || saving} variant="gradient">
            {saving ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <>
                <Check className="size-4" /> Save changes
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
