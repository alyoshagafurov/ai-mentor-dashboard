import { AuthGuard } from "@/components/dashboard/auth-guard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthGuard adminOnly>{children}</AuthGuard>;
}
