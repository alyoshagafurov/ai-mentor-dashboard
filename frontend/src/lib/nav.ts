import {
  LayoutDashboard,
  MessagesSquare,
  User,
  Shield,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  adminOnly?: boolean;
}

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "AI Chat", href: "/chat", icon: MessagesSquare },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Admin", href: "/admin", icon: Shield, adminOnly: true },
];
