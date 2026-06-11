"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Menu, Search, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { MobileSidebar } from "@/components/dashboard/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/chat": "AI Chat",
  "/profile": "Profile & Settings",
  "/admin": "Admin Console",
};

export function Topbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const title =
    Object.entries(titles).find(([href]) => pathname.startsWith(href))?.[1] ??
    "Dashboard";

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur-xl sm:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMenuOpen(true)}
        >
          <Menu />
        </Button>

        <h1 className="text-base font-semibold tracking-tight sm:text-lg">
          {title}
        </h1>

        <div className="ml-auto flex items-center gap-1.5">
          <button className="hidden items-center gap-2 rounded-lg border border-border bg-card/40 px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground md:flex">
            <Search className="size-4" />
            <span>Search…</span>
            <kbd className="ml-6 rounded border border-border bg-muted px-1.5 text-xs">
              ⌘K
            </kbd>
          </button>

          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell />
                  <span className="absolute right-2 top-2 size-2 rounded-full bg-primary ring-2 ring-background" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>3 new notifications</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <ThemeToggle />
        </div>
      </header>

      <MobileSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
