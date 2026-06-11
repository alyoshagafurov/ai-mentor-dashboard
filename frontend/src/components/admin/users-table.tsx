"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { MoreHorizontal, ShieldOff, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { apiFetch, ApiError } from "@/lib/api";
import { initials, timeAgo } from "@/lib/utils";
import type { User } from "@/lib/types";

const planVariant = {
  free: "outline",
  pro: "default",
  enterprise: "success",
} as const;

export function UsersTable({ initial }: { initial: User[] }) {
  const [users, setUsers] = React.useState(initial);

  React.useEffect(() => setUsers(initial), [initial]);

  async function toggle(u: User) {
    // optimistic
    setUsers((prev) =>
      prev.map((x) => (x.id === u.id ? { ...x, is_active: !x.is_active } : x)),
    );
    try {
      await apiFetch<User>(`/v1/admin/users/${u.id}/toggle-active`, {
        method: "PATCH",
      });
      toast.success(`${u.full_name} ${u.is_active ? "deactivated" : "activated"}`);
    } catch (err) {
      // revert
      setUsers((prev) =>
        prev.map((x) => (x.id === u.id ? { ...x, is_active: u.is_active } : x)),
      );
      toast.error(err instanceof ApiError ? err.message : "Action failed");
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="px-4 py-3 font-medium">User</th>
            <th className="px-4 py-3 font-medium">Plan</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Joined</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <motion.tr
              key={u.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              className="border-b border-border/60 transition-colors hover:bg-accent/30"
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar className="size-9 border border-border">
                    <AvatarFallback className="text-xs">
                      {initials(u.full_name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{u.full_name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {u.email}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <Badge variant={planVariant[u.plan]} className="capitalize">
                  {u.plan}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`size-2 rounded-full ${u.is_active ? "bg-emerald-400" : "bg-muted-foreground"}`}
                  />
                  <span className="text-muted-foreground">
                    {u.is_active ? "Active" : "Inactive"}
                  </span>
                </span>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {timeAgo(u.created_at)}
              </td>
              <td className="px-4 py-3 text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground focus:outline-none">
                    <MoreHorizontal className="size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => toggle(u)}>
                      {u.is_active ? (
                        <>
                          <ShieldOff /> Deactivate
                        </>
                      ) : (
                        <>
                          <ShieldCheck /> Activate
                        </>
                      )}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
