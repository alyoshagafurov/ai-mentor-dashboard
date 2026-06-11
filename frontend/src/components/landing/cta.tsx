import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

export function CTA() {
  return (
    <section className="px-4 py-24">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 p-10 text-center sm:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_120%_at_50%_0%,oklch(0.6_0.22_285/0.3),transparent_60%)]" />
          <div className="absolute inset-0 -z-10 glass-strong" />
          <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" /> Start growing today
          </span>
          <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Ready to meet your{" "}
            <span className="text-gradient">AI mentor?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-lg text-muted-foreground">
            Join 2,400+ ambitious builders. Free to start, no credit card
            required.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="gradient" size="xl" className="group">
              <Link href="/register">
                Get started free
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link href="/login">Sign in</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
