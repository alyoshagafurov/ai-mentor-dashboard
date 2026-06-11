"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { UserMenu } from "@/components/dashboard/user-menu";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { navItems } from "@/lib/nav";
import { useAuth } from "@/store/auth-provider";
import { cn } from "@/lib/utils";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <nav className="flex flex-col gap-1">
      {navItems
        .filter((item) => !item.adminOnly || user?.role === "admin")
        .map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl border border-primary/20 bg-primary/10"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <item.icon
                className={cn(
                  "relative size-4.5 shrink-0 transition-colors",
                  active && "text-primary",
                )}
              />
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
    </nav>
  );
}

function UpgradeCard() {
  const { user } = useAuth();
  if (user?.plan !== "free") return null;
  return (
    <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-primary/5 p-4">
      <div className="absolute -right-6 -top-6 size-20 rounded-full bg-primary/20 blur-2xl" />
      <p className="flex items-center gap-1.5 text-sm font-medium">
        <Sparkles className="size-4 text-primary" /> Upgrade to Pro
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Unlock unlimited messages and advanced analytics.
      </p>
      <Progress value={64} className="mt-3" />
      <p className="mt-1.5 text-xs text-muted-foreground">32 / 50 messages used</p>
      <Button asChild variant="gradient" size="sm" className="mt-3 w-full">
        <Link href="/profile?tab=billing">Upgrade now</Link>
      </Button>
    </div>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <div className="px-2 pt-2">
        <Logo />
      </div>
      <div className="flex-1">
        <p className="mb-2 px-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Workspace
        </p>
        <NavLinks onNavigate={onNavigate} />
      </div>
      <UpgradeCard />
      <div className="border-t border-border pt-3">
        <UserMenu />
      </div>
    </div>
  );
}

/** Fixed desktop sidebar. */
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-border bg-card/30 backdrop-blur-xl lg:block">
      <SidebarBody />
    </aside>
  );
}

/** Mobile slide-over sidebar. */
export function MobileSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            className="absolute inset-y-0 left-0 w-72 border-r border-border bg-card"
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute right-3 top-3"
            >
              <X />
            </Button>
            <SidebarBody onNavigate={onClose} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
