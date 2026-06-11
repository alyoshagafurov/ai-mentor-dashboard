"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function ChatEmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="grid size-16 place-items-center rounded-2xl bg-[linear-gradient(135deg,oklch(0.62_0.22_285),oklch(0.6_0.2_330))] shadow-xl shadow-primary/30"
      >
        <Sparkles className="size-8 text-white" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-6 text-2xl font-semibold tracking-tight"
      >
        How can I help you grow today?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="mt-2 max-w-md text-sm text-muted-foreground"
      >
        Ask me to explain a concept, review your code, plan your learning, or
        keep you accountable. I remember our whole conversation.
      </motion.p>
    </div>
  );
}
