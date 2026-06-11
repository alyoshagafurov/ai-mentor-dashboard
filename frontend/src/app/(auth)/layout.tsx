import Link from "next/link";
import { Star } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { AuroraBackground } from "@/components/shared/aurora-background";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      <AuroraBackground />

      {/* Form side */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm py-12">{children}</div>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} AI Mentor · By continuing you agree to our{" "}
          <Link href="#" className="underline-offset-2 hover:underline">
            Terms
          </Link>
        </p>
      </div>

      {/* Brand side */}
      <div className="relative hidden overflow-hidden border-l border-border lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_100%_0%,oklch(0.45_0.2_290/0.45),transparent_55%)]" />
        <div className="absolute inset-0 glass-strong" />
        <div className="relative flex h-full flex-col justify-between p-14">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
            Trusted by 2,400+ builders
          </div>

          <div>
            <div className="mb-5 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <blockquote className="text-2xl font-medium leading-snug tracking-tight">
              “AI Mentor is the first tool that actually made me{" "}
              <span className="text-gradient">excited to learn again.</span> The
              design alone makes it feel like a product from the future.”
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-[#7c5cff] text-sm font-semibold text-white">
                SC
              </span>
              <div>
                <p className="text-sm font-semibold">Sarah Chen</p>
                <p className="text-sm text-muted-foreground">
                  Staff Engineer, Vercel
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { k: "2.4k+", v: "Active users" },
              { k: "1.2M", v: "Messages sent" },
              { k: "4.9★", v: "Avg. rating" },
            ].map((s) => (
              <div key={s.v}>
                <p className="text-2xl font-semibold">{s.k}</p>
                <p className="text-xs text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
