import {
  Brain,
  LineChart,
  MessageSquareCode,
  ShieldCheck,
  Zap,
  Workflow,
} from "lucide-react";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Brain,
    title: "Context-aware coaching",
    desc: "Your mentor remembers every session and adapts its guidance to how you actually learn.",
    className: "md:col-span-2",
    accent: "from-violet-500/20",
  },
  {
    icon: LineChart,
    title: "Beautiful analytics",
    desc: "Track streaks, tokens, and growth with charts that are a joy to read.",
    accent: "from-cyan-500/20",
  },
  {
    icon: MessageSquareCode,
    title: "Markdown + code",
    desc: "Rich responses with syntax-highlighted code blocks and copy-ready snippets.",
    accent: "from-emerald-500/20",
  },
  {
    icon: Zap,
    title: "Real-time streaming",
    desc: "Answers stream token-by-token, so you never wait on a spinner.",
    className: "md:col-span-2",
    accent: "from-amber-500/20",
  },
  {
    icon: ShieldCheck,
    title: "Secure by design",
    desc: "JWT sessions, hashed credentials, and role-based access out of the box.",
    accent: "from-rose-500/20",
  },
  {
    icon: Workflow,
    title: "Built to scale",
    desc: "Clean, layered architecture that grows from side-project to startup.",
    className: "md:col-span-2",
    accent: "from-blue-500/20",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Everything you need
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            A mentor that feels like magic
          </h2>
          <p className="mt-4 text-balance text-lg text-muted-foreground">
            Thoughtful details everywhere — from the typography to the way every
            interaction responds to you.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <Reveal
              key={f.title}
              className={cn(
                "group card-hover relative overflow-hidden rounded-2xl border border-border bg-card/40 p-7",
                f.className,
              )}
            >
              <div
                className={cn(
                  "absolute -right-10 -top-10 size-40 rounded-full bg-gradient-to-br to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100",
                  f.accent,
                )}
              />
              <div className="relative">
                <div className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-background/60 text-primary shadow-sm">
                  <f.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
