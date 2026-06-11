"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroPreview } from "@/components/landing/hero-preview";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative flex flex-col items-center px-4 pt-36 pb-20 text-center sm:pt-44">
      {/* Announcement pill */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        <Link
          href="#product"
          className="group inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="flex size-5 items-center justify-center rounded-full bg-primary/20 text-primary">
            <Sparkles className="size-3" />
          </span>
          Introducing AI Mentor 2.0 — now with real-time coaching
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.08, ease }}
        className="mt-8 max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
      >
        Your personal{" "}
        <span className="text-gradient">AI mentor</span>
        <br className="hidden sm:block" /> for relentless growth
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.16, ease }}
        className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl"
      >
        Beautiful analytics, an intelligent chat mentor, and a dashboard that
        makes progress feel inevitable. Built for people who take their craft
        seriously.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.24, ease }}
        className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
      >
        <Button asChild variant="gradient" size="xl" className="group">
          <Link href="/register">
            Start free trial
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
        <Button asChild variant="glass" size="xl">
          <Link href="#product">
            <Play className="size-4" /> Watch demo
          </Link>
        </Button>
      </motion.div>

      {/* Social proof */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.34, ease }}
        className="mt-8 flex flex-col items-center gap-3 text-sm text-muted-foreground sm:flex-row sm:gap-5"
      >
        <div className="flex -space-x-2.5">
          {["#7c5cff", "#19b6c9", "#f25fb0", "#f5a524", "#5b8def"].map((c, i) => (
            <span
              key={i}
              className="size-8 rounded-full border-2 border-background"
              style={{ background: c }}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="font-medium text-foreground">4.9/5</span>
          <span>from 2,400+ ambitious builders</span>
        </div>
      </motion.div>

      {/* Floating app preview */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.4, ease }}
        className="relative mt-16 w-full max-w-5xl"
      >
        <div className="absolute -inset-x-10 -top-10 bottom-0 -z-10 bg-radial-glow" />
        <HeroPreview />
      </motion.div>
    </section>
  );
}
