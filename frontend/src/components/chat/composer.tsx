"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUp, Square } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const SUGGESTIONS = [
  "Explain async/await like I'm five",
  "Review my system design approach",
  "Create a 2-week learning plan",
  "Debug this Python error",
];

export function Composer({
  onSend,
  streaming,
  showSuggestions,
}: {
  onSend: (value: string) => void;
  streaming: boolean;
  showSuggestions?: boolean;
}) {
  const [value, setValue] = React.useState("");
  const ref = React.useRef<HTMLTextAreaElement>(null);

  const autoSize = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, []);

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || streaming) return;
    onSend(trimmed);
    setValue("");
    requestAnimationFrame(autoSize);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      {showSuggestions && (
        <div className="mb-3 flex flex-wrap justify-center gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => onSend(s)}
              className="rounded-full border border-border bg-card/40 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative flex items-end gap-2 rounded-2xl border border-border bg-card/60 p-2 shadow-lg backdrop-blur-xl focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/15"
      >
        <Textarea
          ref={ref}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            autoSize();
          }}
          onKeyDown={onKeyDown}
          rows={1}
          placeholder="Ask your AI mentor anything…"
          className="min-h-[44px] resize-none border-0 bg-transparent px-3 py-2.5 shadow-none focus-visible:ring-0"
        />
        <button
          onClick={submit}
          disabled={!value.trim() && !streaming}
          aria-label="Send message"
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,oklch(0.6_0.22_285),oklch(0.6_0.2_330))] text-white shadow-md transition-all hover:brightness-110 disabled:opacity-40 disabled:saturate-50"
        >
          {streaming ? (
            <Square className="size-4 fill-current" />
          ) : (
            <ArrowUp className="size-5" />
          )}
        </button>
      </motion.div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        AI Mentor can make mistakes. Press{" "}
        <kbd className="rounded border border-border bg-muted px-1">Enter</kbd> to
        send,{" "}
        <kbd className="rounded border border-border bg-muted px-1">Shift+Enter</kbd>{" "}
        for a new line.
      </p>
    </div>
  );
}
