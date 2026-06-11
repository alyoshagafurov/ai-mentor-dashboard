import { cn } from "@/lib/utils";

/**
 * Ambient animated background — three blurred aurora blobs plus a faint grid.
 * Purely decorative, `pointer-events-none`, sits behind page content.
 */
export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-0 bg-grid opacity-[0.4]" />
      <div className="absolute -left-32 -top-32 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,oklch(0.6_0.22_285/0.35),transparent_60%)] blur-3xl animate-aurora" />
      <div className="absolute right-[-10rem] top-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,oklch(0.65_0.18_200/0.3),transparent_60%)] blur-3xl animate-aurora [animation-delay:-6s]" />
      <div className="absolute bottom-[-12rem] left-1/3 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,oklch(0.7_0.18_330/0.25),transparent_60%)] blur-3xl animate-aurora [animation-delay:-12s]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
    </div>
  );
}
