"use client";

import { motion } from "framer-motion";
import { Check, MessagesSquare, Gauge, Bot } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";

const blocks = [
  {
    eyebrow: "AI Chat",
    icon: Bot,
    title: "Conversations that actually understand you",
    desc: "A ChatGPT-class interface with streaming responses, persistent history, and a sidebar of every session you've ever had.",
    points: [
      "Token-by-token streaming",
      "Markdown & code highlighting",
      "Searchable session history",
    ],
    visual: <ChatVisual />,
  },
  {
    eyebrow: "Analytics",
    icon: Gauge,
    title: "See your growth in real time",
    desc: "Every message, token, and streak rendered in charts you'll actually want to look at. Know exactly where you're improving.",
    points: ["Live activity charts", "Usage & quota tracking", "Skill breakdowns"],
    visual: <AnalyticsVisual />,
    reverse: true,
  },
];

export function ProductShowcase() {
  return (
    <section id="product" className="scroll-mt-24 px-4 py-24">
      <div className="mx-auto max-w-6xl space-y-28">
        {blocks.map((b) => (
          <div
            key={b.title}
            className={`grid items-center gap-10 md:grid-cols-2 ${b.reverse ? "md:[direction:rtl]" : ""}`}
          >
            <Reveal className="[direction:ltr]">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                <b.icon className="size-3.5" /> {b.eyebrow}
              </span>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {b.title}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{b.desc}</p>
              <ul className="mt-6 space-y-3">
                {b.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm">
                    <span className="grid size-5 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Check className="size-3" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="[direction:ltr]">
              {b.visual}
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

function ChatVisual() {
  const msgs = [
    { role: "user", text: "How do I structure a scalable FastAPI app?" },
    {
      role: "assistant",
      text: "Great question! Use a layered architecture: routers → services → repositories. Keep your business logic out of the route handlers…",
    },
    { role: "user", text: "Show me the folder layout." },
  ];
  return (
    <div className="rounded-2xl border border-border glass-strong p-4 shadow-xl">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium">
        <MessagesSquare className="size-4 text-primary" /> Mentor session
      </div>
      <div className="space-y-3">
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: m.role === "user" ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                m.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card/70"
              }`}
            >
              {m.text}
            </div>
          </motion.div>
        ))}
        <div className="flex justify-start">
          <div className="flex gap-1 rounded-2xl border border-border bg-card/70 px-4 py-3">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-1.5 animate-pulse rounded-full bg-muted-foreground"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsVisual() {
  const line = [30, 45, 38, 62, 55, 80, 72, 95];
  const max = Math.max(...line);
  return (
    <div className="rounded-2xl border border-border glass-strong p-6 shadow-xl">
      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Total tokens</p>
          <p className="text-3xl font-semibold">1.28M</p>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-400">
          +24.6%
        </span>
      </div>
      <svg viewBox="0 0 320 120" className="mt-6 w-full">
        <defs>
          <linearGradient id="heroLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.7 0.2 285)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="oklch(0.7 0.2 285)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {(() => {
          const pts = line.map(
            (v, i) => [(i / (line.length - 1)) * 320, 110 - (v / max) * 95] as const,
          );
          const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
          const area = `${d} L320,120 L0,120 Z`;
          return (
            <>
              <motion.path
                d={area}
                fill="url(#heroLine)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              />
              <motion.path
                d={d}
                fill="none"
                stroke="oklch(0.72 0.2 285)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </>
          );
        })()}
      </svg>
    </div>
  );
}
