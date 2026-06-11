import { AuthGuard } from "@/components/dashboard/auth-guard";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
import { AuroraBackground } from "@/components/shared/aurora-background";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="relative min-h-screen">
        <AuroraBackground className="opacity-60" />
        <Sidebar />
        <div className="lg:pl-72">
          <Topbar />
          {children}
        </div>
      </div>
    </AuthGuard>
  );
}
